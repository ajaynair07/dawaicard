/* Runs in <head> so the saved or system theme applies before the page paints (no white flash). */
(function () {
  var t = '';
  try { t = JSON.parse(localStorage.getItem('dawaicard.v1.theme') || '""'); } catch (e) { t = ''; }
  if (t !== 'light' && t !== 'dark') {
    t = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.setAttribute('data-theme', t);
})();
