const mongoose = require('mongoose');
const { ARTICLE_CTA_FORM_TYPES } = require('../utils/articleCtaForms');

/**
 * A resources/blog article.
 *
 * `content` is rich HTML produced by the admin editor. `image` is the cover
 * image — an absolute URL pointing at a file under /uploads/blogs/ (see
 * routes/blogs.js). `url` is the public slug the article is served under
 * (/resources/<url> on the frontend); it is unique so two articles can never
 * fight over the same public path.
 */
const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    image: { type: String, default: null },
    // Describes the cover for screen readers and image search. Empty means the
    // frontend falls back to the title.
    imageAlt: { type: String, trim: true, default: '' },

    // Sparse: articles without a slug are still allowed, and `null` slugs must
    // not collide with each other under the unique index.
    url: { type: String, trim: true, default: null, unique: true, sparse: true },

    // Which Resources tab the article belongs to: Blogs, Guides or Case Studies.
    // Articles saved before this field existed have no value and count as blogs
    // (see the `type` filter in routes/blogs.js).
    resourceType: {
      type: String,
      enum: ['blog', 'guide', 'case-study'],
      default: 'blog',
    },

    category: { type: String, trim: true, default: '' },
    metaDescription: { type: String, trim: true, default: '' },
    // Who wrote it. Null credits the firm. Populated on single-article reads.
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'Author', default: null },

    // ── SEO / answer-engine fields — all optional ───────────────────────────
    // Replaces `title` in the <title> tag only; the on-page heading stays `title`.
    seoTitle: { type: String, trim: true, default: '' },
    // The one phrase the article targets. Drives the admin's on-page checks.
    focusKeyword: { type: String, trim: true, default: '' },
    // Lowercased, de-duplicated topics. Used for related articles and the
    // `keywords` JSON-LD property — not for a <meta name="keywords"> tag.
    keywords: { type: [String], default: [] },
    // Short summary bullets shown above the body: the answer-first block AI
    // answer engines tend to quote.
    keyTakeaways: { type: [String], default: [] },
    // Rendered on the page and as FAQPage structured data.
    faqs: {
      type: [
        new mongoose.Schema(
          {
            question: { type: String, trim: true, required: true },
            answer: { type: String, trim: true, required: true },
          },
          { _id: false }
        ),
      ],
      default: [],
    },

    // ── Calls to action — both optional ─────────────────────────────────────
    // Articles saved before these existed have no value (null) and show no CTA.
    // Primary: a button that opens an enquiry form in a modal. `formType` picks
    // which form (see ARTICLE_CTA_FORM_TYPES); the rest is display copy, and
    // blank copy falls back to the form type's defaults on the frontend.
    primaryCta: {
      type: new mongoose.Schema(
        {
          formType: { type: String, enum: ARTICLE_CTA_FORM_TYPES, required: true },
          label: { type: String, trim: true, default: '' },
          heading: { type: String, trim: true, default: '' },
          text: { type: String, trim: true, default: '' },
        },
        { _id: false }
      ),
      default: null,
    },
    // Secondary: a plain link to a service page (relative path or https URL).
    secondaryCta: {
      type: new mongoose.Schema(
        {
          label: { type: String, trim: true, required: true },
          url: { type: String, trim: true, required: true },
        },
        { _id: false }
      ),
      default: null,
    },
  },
  { timestamps: true }
);

blogSchema.index({ createdAt: -1 });
blogSchema.index({ resourceType: 1, createdAt: -1 });
blogSchema.index({ category: 1, createdAt: -1 });
blogSchema.index({ keywords: 1 });
blogSchema.index({ author: 1, createdAt: -1 });

module.exports = mongoose.model('Blog', blogSchema);
