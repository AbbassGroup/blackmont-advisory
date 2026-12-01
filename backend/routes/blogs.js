const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const Blog = require('../models/Blog');
const authMiddleware = require('../middleware/auth.middleware');
const { ARTICLE_CTA_FORM_TYPES } = require('../utils/articleCtaForms');

const router = express.Router();

// ─── Image uploads ────────────────────────────────────────────────────────────
const uploadDir = path.join(__dirname, '../uploads/blogs/');
fs.mkdirSync(uploadDir, { recursive: true });
const MAX_UPLOAD_MB = 10;

// Keep the original extension so the file is served with the right content type.
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = (path.extname(file.originalname) || '').toLowerCase();
    cb(null, `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: MAX_UPLOAD_MB * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Uploaded file must be an image'), false);
  },
});

function multerErrorHandler(err, req, res, next) {
  if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
    return fail(res, 400, `File too large. Maximum allowed size is ${MAX_UPLOAD_MB}MB.`);
  }
  if (err) return fail(res, 400, err.message);
  next();
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
const OBJECT_ID_RE = /^[0-9a-fA-F]{24}$/;
const DEFAULT_PER_PAGE = 12;

// The Resources tabs. An article's `resourceType` is one of these.
const RESOURCE_TYPES = ['blog', 'guide', 'case-study'];

// Mongo filter for one resource type. Blogs also match older articles saved
// before `resourceType` existed (the field is missing, which `null` matches).
function resourceTypeFilter(type) {
  return type === 'blog' ? { $in: ['blog', null] } : type;
}

// Reads `resourceType` from a request body: a valid type, `undefined` when it
// was not sent, or `false` when it was sent but is not one of RESOURCE_TYPES.
function readResourceType(body) {
  if (body.resourceType === undefined || body.resourceType === '') return undefined;
  return RESOURCE_TYPES.includes(body.resourceType) ? body.resourceType : false;
}

function publicBase(req) {
  return process.env.BACKEND_URL || `${req.protocol}://${req.get('host')}`;
}

function ok(res, statusCode, message, extra = {}) {
  return res.status(statusCode).json({ success: true, statusCode, message, ...extra });
}

function fail(res, statusCode, message, error) {
  return res
    .status(statusCode)
    .json({ success: false, statusCode, message, ...(error ? { error } : {}) });
}

// The frontend reads `_id` like everywhere else in this API; `id` is kept as an
// alias so clients written against the original blogs service keep working.
function serializeBlog(blog) {
  const doc = typeof blog.toObject === 'function' ? blog.toObject() : blog;
  // Older articles have no stored type; they are blogs.
  return { ...doc, resourceType: doc.resourceType || 'blog', id: String(doc._id) };
}

// ─── SEO fields ───────────────────────────────────────────────────────────────
const MAX_KEYWORDS = 10;
const MAX_TAKEAWAYS = 8;
const MAX_FAQS = 15;

// Array fields arrive in a multipart body, so the client sends them as JSON
// strings. Anything unparseable is treated as empty rather than failing the save.
function parseJsonArray(value) {
  if (Array.isArray(value)) return value;
  if (typeof value !== 'string' || !value.trim()) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const cleanText = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();

/**
 * The SEO fields present in a request body, cleaned. Only keys the client sent
 * are returned, so PUT keeps its "absent means unchanged" semantics.
 */
function readSeoFields(body) {
  const fields = {};

  if (body.seoTitle !== undefined) fields.seoTitle = cleanText(body.seoTitle);
  if (body.focusKeyword !== undefined) fields.focusKeyword = cleanText(body.focusKeyword).toLowerCase();

  if (body.keywords !== undefined) {
    const keywords = parseJsonArray(body.keywords).map((k) => cleanText(k).toLowerCase()).filter(Boolean);
    fields.keywords = [...new Set(keywords)].slice(0, MAX_KEYWORDS);
  }
  if (body.keyTakeaways !== undefined) {
    fields.keyTakeaways = parseJsonArray(body.keyTakeaways).map(cleanText).filter(Boolean).slice(0, MAX_TAKEAWAYS);
  }
  if (body.faqs !== undefined) {
    fields.faqs = parseJsonArray(body.faqs)
      .map((faq) => ({ question: cleanText(faq?.question), answer: String(faq?.answer ?? '').trim() }))
      .filter((faq) => faq.question && faq.answer)
      .slice(0, MAX_FAQS);
  }

  return fields;
}

// ─── Calls to action ──────────────────────────────────────────────────────────
const MAX_CTA_LABEL = 80;
const MAX_CTA_HEADING = 120;
const MAX_CTA_TEXT = 400;

// Like parseJsonArray, for the CTA objects. Anything unparseable or empty is null.
function parseJsonObject(value) {
  if (value && typeof value === 'object' && !Array.isArray(value)) return value;
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const parsed = JSON.parse(value);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

// A site path ("/selling-a-business") or an absolute http(s) URL. No
// javascript:, protocol-relative or other schemes — this lands in an href.
function isSafeCtaUrl(url) {
  if (/^\/(?!\/)/.test(url)) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * The CTA fields present in a request body. Like readSeoFields, only keys the
 * client sent are returned (absent means unchanged on PUT); a sent-but-empty
 * value clears the CTA to null. Returns `{ error }` for invalid input.
 */
function readCtaFields(body) {
  const fields = {};

  if (body.primaryCta !== undefined) {
    const cta = parseJsonObject(body.primaryCta);
    const formType = cleanText(cta?.formType);
    if (!formType) {
      fields.primaryCta = null;
    } else if (!ARTICLE_CTA_FORM_TYPES.includes(formType)) {
      return { error: 'Invalid primary CTA form type' };
    } else {
      fields.primaryCta = {
        formType,
        label: cleanText(cta.label).slice(0, MAX_CTA_LABEL),
        heading: cleanText(cta.heading).slice(0, MAX_CTA_HEADING),
        text: cleanText(cta.text).slice(0, MAX_CTA_TEXT),
      };
    }
  }

  if (body.secondaryCta !== undefined) {
    const cta = parseJsonObject(body.secondaryCta);
    const url = cleanText(cta?.url);
    const label = cleanText(cta?.label).slice(0, MAX_CTA_LABEL);
    if (!url) {
      fields.secondaryCta = null;
    } else if (!isSafeCtaUrl(url)) {
      return { error: 'Secondary CTA URL must be a site path (/…) or an http(s) URL' };
    } else if (!label) {
      return { error: 'Secondary CTA needs link text' };
    } else {
      fields.secondaryCta = { label, url };
    }
  }

  return { fields };
}

/**
 * The `author` field if the request sent one: an ObjectId, or null to credit
 * the firm. `undefined` means "not sent"; `false` means sent but malformed.
 */
function readAuthor(body) {
  if (body.author === undefined) return undefined;
  const value = String(body.author || '').trim();
  if (!value) return null;
  return OBJECT_ID_RE.test(value) ? value : false;
}

// Public author fields embedded in a single-article response.
const AUTHOR_FIELDS = 'name slug role bio credentials photo linkedin';

const IMAGE_EXT_BY_MIME = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/gif': '.gif',
  'image/webp': '.webp',
  'image/svg+xml': '.svg',
  'image/avif': '.avif',
  'image/bmp': '.bmp',
};

// Rich-text editors paste images straight into the HTML as `data:` URIs. Left
// alone they bloat the document (a couple of screenshots can outgrow Mongo's
// 16MB per-document limit) and are re-sent in full on every read. Write each one
// to /uploads/blogs/ and swap the src for its URL, exactly like the cover image.
function processBlogContentImages(content, baseUrl) {
  if (!content || !content.includes('data:image/')) return content || '';

  const dataUriRe = /data:(image\/[a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=\s]+)/g;

  return content.replace(dataUriRe, (match, mimeType, base64) => {
    try {
      const buffer = Buffer.from(base64.replace(/\s/g, ''), 'base64');
      if (!buffer.length) return match;

      const ext = IMAGE_EXT_BY_MIME[mimeType.toLowerCase()] || '.png';
      const filename = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`;
      fs.writeFileSync(path.join(uploadDir, filename), buffer);
      return `${baseUrl}/uploads/blogs/${filename}`;
    } catch (error) {
      // A single unreadable image must not fail the whole save — leave it inline.
      console.error('Failed to extract inline blog image:', error.message);
      return match;
    }
  });
}

// Best-effort cleanup of a cover image we own, so replaced/deleted articles
// don't leave orphaned files behind. Only ever touches /uploads/blogs/.
function removeUploadedImage(imageUrl) {
  if (!imageUrl) return;

  const marker = '/uploads/blogs/';
  const index = imageUrl.indexOf(marker);
  if (index === -1) return;

  const filename = path.basename(imageUrl.slice(index + marker.length));
  const target = path.join(uploadDir, filename);
  if (!target.startsWith(uploadDir)) return;

  fs.promises.unlink(target).catch(() => {});
}

// ─── Public routes ────────────────────────────────────────────────────────────

// GET / — paginated list, newest first. 12 per page unless overridden.
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = DEFAULT_PER_PAGE, category, search = '', author, type } = req.query;

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || DEFAULT_PER_PAGE));

    const query = {};
    // ?type=blog|guide|case-study — one Resources tab. Omitted: every type (admin list).
    if (type) {
      if (!RESOURCE_TYPES.includes(type)) return fail(res, 400, 'Invalid resource type');
      query.resourceType = resourceTypeFilter(type);
    }
    if (category) query.category = { $regex: new RegExp(`^${category}$`, 'i') };
    if (author) {
      if (!OBJECT_ID_RE.test(author)) return fail(res, 400, 'Invalid author ID format');
      query.author = author;
    }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
        { metaDescription: { $regex: search, $options: 'i' } },
        { keywords: { $regex: search, $options: 'i' } },
      ];
    }

    const [blogs, total] = await Promise.all([
      Blog.find(query)
        .sort({ createdAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum)
        .lean(),
      Blog.countDocuments(query),
    ]);

    const totalPages = Math.ceil(total / limitNum) || 1;

    return ok(res, 200, 'Blogs fetched successfully', {
      data: blogs.map(serializeBlog),
      pagination: {
        total,
        page: pageNum,
        perPage: limitNum,
        totalPages,
        hasNextPage: pageNum < totalPages,
        hasPrevPage: pageNum > 1,
      },
    });
  } catch (error) {
    console.error('Error fetching blogs:', error);
    return fail(res, 500, 'Failed to fetch blogs', error.message);
  }
});

// GET /:id/related — other articles on the same topic, for the article sidebar.
// Ranked by shared keywords, then same category, then recency; topped up with
// the latest articles so the sidebar is never short just because tags are thin.
router.get('/:id/related', async (req, res) => {
  try {
    const { id } = req.params;
    const limit = Math.min(10, Math.max(1, parseInt(req.query.limit, 10) || 3));

    const blog = OBJECT_ID_RE.test(id)
      ? await Blog.findById(id).select('keywords category resourceType').lean()
      : await Blog.findOne({ url: id }).select('keywords category resourceType').lean();
    if (!blog) return fail(res, 404, 'Blog not found');

    // The sidebar only needs card fields — never ship article bodies here.
    const CARD_FIELDS = 'title url image imageAlt category resourceType createdAt updatedAt keywords';
    // Same Resources tab only: a guide suggests guides, a case study case studies.
    const others = {
      _id: { $ne: blog._id },
      url: { $ne: null },
      resourceType: resourceTypeFilter(blog.resourceType || 'blog'),
    };

    const topical = [];
    if (blog.keywords?.length) topical.push({ keywords: { $in: blog.keywords } });
    if (blog.category) topical.push({ category: blog.category });

    const candidates = topical.length
      ? await Blog.find({ ...others, $or: topical }).select(CARD_FIELDS).lean()
      : [];

    const ownKeywords = new Set(blog.keywords || []);
    const score = (b) =>
      (b.keywords || []).filter((k) => ownKeywords.has(k)).length * 2 +
      (blog.category && b.category === blog.category ? 1 : 0);

    const related = candidates
      .sort((a, b) => score(b) - score(a) || b.createdAt - a.createdAt)
      .slice(0, limit);

    if (related.length < limit) {
      const latest = await Blog.find({ ...others, _id: { $nin: [blog._id, ...related.map((b) => b._id)] } })
        .select(CARD_FIELDS)
        .sort({ createdAt: -1 })
        .limit(limit - related.length)
        .lean();
      related.push(...latest);
    }

    return ok(res, 200, 'Related blogs fetched successfully', { data: related.map(serializeBlog) });
  } catch (error) {
    console.error('Error fetching related blogs:', error);
    return fail(res, 500, 'Failed to fetch related blogs', error.message);
  }
});

// GET /:id — a single article. Accepts the ObjectId or, so the public
// /resources/<slug> page can fetch directly, the article's `url` slug.
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const blog = OBJECT_ID_RE.test(id)
      ? await Blog.findById(id).populate('author', AUTHOR_FIELDS).lean()
      : await Blog.findOne({ url: id }).populate('author', AUTHOR_FIELDS).lean();

    if (!blog) return fail(res, 404, 'Blog not found');

    return ok(res, 200, 'Blog fetched successfully', { data: serializeBlog(blog) });
  } catch (error) {
    console.error('Error fetching blog:', error);
    return fail(res, 500, 'Failed to fetch blog', error.message);
  }
});

// ─── Everything below requires an authenticated admin/broker ──────────────────
router.use(authMiddleware);

// POST / — create an article. Multipart, with an optional cover `image`.
async function createBlog(req, res) {
  try {
    const { title, content, url, category, metaDescription, imageAlt } = req.body;

    if (!title || !String(title).trim()) {
      return fail(res, 400, 'Title is required');
    }
    if (!content || !String(content).trim()) {
      return fail(res, 400, 'Content is required');
    }
    const author = readAuthor(req.body);
    if (author === false) return fail(res, 400, 'Invalid author');
    const resourceType = readResourceType(req.body);
    if (resourceType === false) return fail(res, 400, 'Invalid resource type');
    const cta = readCtaFields(req.body);
    if (cta.error) return fail(res, 400, cta.error);

    const blog = await Blog.create({
      author: author ?? null,
      resourceType: resourceType ?? 'blog',
      title: String(title).trim(),
      content: processBlogContentImages(content, publicBase(req)),
      url: url ? String(url).trim() : null,
      category: category || '',
      metaDescription: metaDescription || '',
      imageAlt: imageAlt || '',
      ...readSeoFields(req.body),
      ...cta.fields,
      image: req.file ? `${publicBase(req)}/uploads/blogs/${req.file.filename}` : null,
    });

    return ok(res, 201, 'Blog created successfully', { data: serializeBlog(blog) });
  } catch (error) {
    if (error.code === 11000) {
      return fail(res, 409, 'A blog with this URL already exists');
    }
    console.error('Error creating blog:', error);
    return fail(res, 500, 'Failed to create blog', error.message);
  }
}

router.post('/', upload.single('image'), multerErrorHandler, createBlog);
// `/add` mirrors the original blogs service, so clients written against it work unchanged.
router.post('/add', upload.single('image'), multerErrorHandler, createBlog);

// POST /upload — store one image and hand back its URL. Backs the editor's
// image button and the cover-image quick upload, which both need a URL before
// the article itself is saved.
router.post('/upload', upload.single('image'), multerErrorHandler, async (req, res) => {
  try {
    if (!req.file) return fail(res, 400, 'No image provided');

    const url = `${publicBase(req)}/uploads/blogs/${req.file.filename}`;
    return ok(res, 201, 'Image uploaded successfully', { data: { url } });
  } catch (error) {
    console.error('Error uploading blog image:', error);
    return fail(res, 500, 'Failed to upload image', error.message);
  }
});

// PUT /:id — partial update; only the fields present in the request change.
router.put('/:id', upload.single('image'), multerErrorHandler, async (req, res) => {
  try {
    if (!OBJECT_ID_RE.test(req.params.id)) {
      return fail(res, 400, 'Invalid blog ID format');
    }

    const blog = await Blog.findById(req.params.id);
    if (!blog) return fail(res, 404, 'Blog not found');

    const { title, content, url, category, metaDescription, imageAlt } = req.body;

    if (title !== undefined) blog.title = String(title).trim();
    if (content !== undefined) blog.content = processBlogContentImages(content, publicBase(req));
    if (url !== undefined) blog.url = url ? String(url).trim() : null;
    if (category !== undefined) blog.category = category;
    if (metaDescription !== undefined) blog.metaDescription = metaDescription;
    if (imageAlt !== undefined) blog.imageAlt = imageAlt;
    Object.assign(blog, readSeoFields(req.body));

    const cta = readCtaFields(req.body);
    if (cta.error) return fail(res, 400, cta.error);
    Object.assign(blog, cta.fields);

    const resourceType = readResourceType(req.body);
    if (resourceType === false) return fail(res, 400, 'Invalid resource type');
    if (resourceType !== undefined) blog.resourceType = resourceType;

    const author = readAuthor(req.body);
    if (author === false) return fail(res, 400, 'Invalid author');
    if (author !== undefined) blog.author = author;

    if (req.file) {
      const previousImage = blog.image;
      blog.image = `${publicBase(req)}/uploads/blogs/${req.file.filename}`;
      removeUploadedImage(previousImage);
    } else if (req.body.removeImage === 'true') {
      // Clearing the cover without replacing it. Needs its own flag: an absent
      // `image` field means "leave it alone", so it can't also mean "remove".
      removeUploadedImage(blog.image);
      blog.image = null;
    }

    await blog.save();

    return ok(res, 200, 'Blog updated successfully', { data: serializeBlog(blog) });
  } catch (error) {
    if (error.code === 11000) {
      return fail(res, 409, 'A blog with this URL already exists');
    }
    console.error('Error updating blog:', error);
    return fail(res, 500, 'Failed to update blog', error.message);
  }
});

// DELETE /:id — hard delete, along with its cover image.
router.delete('/:id', async (req, res) => {
  try {
    if (!OBJECT_ID_RE.test(req.params.id)) {
      return fail(res, 400, 'Invalid blog ID format');
    }

    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) return fail(res, 404, 'Blog not found');

    removeUploadedImage(blog.image);

    return ok(res, 200, 'Blog deleted successfully', { data: serializeBlog(blog) });
  } catch (error) {
    console.error('Error deleting blog:', error);
    return fail(res, 500, 'Failed to delete blog', error.message);
  }
});

module.exports = router;
