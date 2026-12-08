const Enquiry = require('../models/Enquiry');

// Nexar has no concept of NDA approval (contacts are pushed at CA submission,
// before any decision), so join its prospect list to Enquiry.ndaStatus on email.

// Emails with an approved CA for this listing, lowercased.
async function approvedProspectEmails(listingId) {
  const approved = await Enquiry.find(
    { listingId, source: 'Confidentiality Agreement', ndaStatus: 'approved' },
    { email: 1 },
  ).lean();

  return new Set(
    approved.map((e) => (e.email || '').toLowerCase().trim()).filter(Boolean),
  );
}

// Drop prospects without an approved CA. No email = no match = excluded.
async function filterApprovedProspects(listingId, prospects) {
  const allowed = await approvedProspectEmails(listingId);
  return (prospects || []).filter((p) =>
    allowed.has((p?.email || '').toLowerCase().trim()),
  );
}

// Both portals use the same approval join and access summary. A buyer may
// have multiple approvals; prefer their latest unrevoked grant so an older
// working link is not hidden by a newer revoked one.
async function enrichApprovedProspects(listingId, prospects) {
  const approved = await Enquiry.find(
    { listingId, source: 'Confidentiality Agreement', ndaStatus: 'approved' },
    { email: 1, imRevoked: 1, imSharedAt: 1, updatedAt: 1 },
  ).sort({ createdAt: -1, _id: -1 }).lean();
  const accessByEmail = new Map();
  const sharedAt = (record) => new Date(record.imSharedAt || record.updatedAt || 0).getTime();
  for (const enquiry of approved) {
    const email = (enquiry.email || '').trim().toLowerCase();
    if (!email) continue;
    const current = accessByEmail.get(email);
    if (!current || (!enquiry.imRevoked && (current.imRevoked || sharedAt(enquiry) > sharedAt(current)))) {
      accessByEmail.set(email, enquiry);
    }
  }
  return (prospects || []).flatMap((prospect) => {
    const enquiry = accessByEmail.get((prospect?.email || '').trim().toLowerCase());
    if (!enquiry) return [];
    return [{
      ...prospect,
      enquiryId: enquiry._id,
      imRevoked: Boolean(enquiry.imRevoked),
      imSharedAt: enquiry.imSharedAt || enquiry.updatedAt || null,
    }];
  });
}

module.exports = { approvedProspectEmails, filterApprovedProspects, enrichApprovedProspects };
