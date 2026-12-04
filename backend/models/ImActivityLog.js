const mongoose = require('mongoose');

// Suspicious actions detected while an approved buyer has an Information
// Memorandum open (screenshot keys, print/save/copy attempts, developer tools,
// leaving the page). Browsers can't block OS-level screen capture, so these are
// logged for the broker to review alongside the IM view history.
const imActivityLogSchema = new mongoose.Schema({
  listingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Listing', required: true, index: true },
  enquiryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Enquiry', required: true, index: true },
  email: { type: String },
  name: { type: String },
  type: {
    type: String,
    required: true,
    enum: [
      'screenshot_key', // PrintScreen pressed
      'screenshot_shortcut', // Win+Shift+S / Cmd+Shift+3/4/5 (detected or strongly suspected)
      'print_attempt', // Ctrl/Cmd+P or the browser print dialog
      'save_attempt', // Ctrl/Cmd+S
      'copy_attempt', // copy / cut of document content
      'devtools_attempt', // F12, Ctrl+Shift+I/J/C, view-source
      'left_page', // window lost focus or tab hidden while the IM was open
    ],
  },
  viewer: { type: String, enum: ['web', 'pdf'], default: 'web' },
  ip: { type: String },
  userAgent: { type: String },
}, { timestamps: true });

imActivityLogSchema.index({ enquiryId: 1, type: 1, createdAt: -1 });

module.exports = mongoose.model('ImActivityLog', imActivityLogSchema);
