/* Runs in <head> before first paint: opts the page into motion unless the
   visitor prefers reduced motion. A fallback timer reveals all content if
   motion.js fails to load. */
(function () {
  var root = document.documentElement;
  try {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  } catch (e) { /* ignore */ }
  root.classList.add("motion");
  window.__motionFallback = window.setTimeout(function () {
    root.classList.add("motion-fallback");
  }, 3000);
})();
