"use strict";

function escapeHtml(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* Escape text, then turn *accent* into <em>accent</em>. Output with <%- %>. */
function rich(s) {
  return escapeHtml(s).replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

module.exports = { escapeHtml, rich };
