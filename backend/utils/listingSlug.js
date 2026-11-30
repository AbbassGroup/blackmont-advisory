const Listing = require('../models/Listing');

const OBJECT_ID_RE = /^[0-9a-fA-F]{24}$/;

const slugify = (text) =>
  String(text || '')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/g, '');

/**
 * Build a URL slug from a listing title, unique across listings.
 * Appends -2, -3… on collision. Never returns a 24-hex string (would be
 * confused with an ObjectId) or the pinned listing's reserved slug.
 */
async function generateListingSlug(title, excludeId) {
  let base = slugify(title) || 'listing';
  if (OBJECT_ID_RE.test(base) || base === 'exclusive-5m-acquisition-opportunities') {
    base = `${base}-listing`;
  }

  let candidate = base;
  for (let n = 2; n < 1000; n++) {
    const query = { slug: candidate };
    if (excludeId) query._id = { $ne: excludeId };
    if (!(await Listing.exists(query))) return candidate;
    candidate = `${base}-${n}`;
  }
  return `${base}-${Date.now()}`;
}

/**
 * Backfill slugs for listings created before slugs existed. Mutates the given
 * docs/objects so the response already carries the slug. Existing slugs are
 * never changed, so shared URLs stay stable even if the title is edited.
 */
async function ensureSlugs(listings) {
  for (const listing of listings) {
    if (listing.slug) continue;
    const slug = await generateListingSlug(listing.title, listing._id);
    await Listing.updateOne({ _id: listing._id }, { $set: { slug } });
    listing.slug = slug;
  }
  return listings;
}

module.exports = { slugify, generateListingSlug, ensureSlugs, OBJECT_ID_RE };
