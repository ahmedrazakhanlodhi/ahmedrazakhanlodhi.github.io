// Keep JS minimal: fast, low-risk, easy to maintain.
(function () {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
