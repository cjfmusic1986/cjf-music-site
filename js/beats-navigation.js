/* Add future beat collections to this list. All pages use this submenu. */
(() => {
  const submenu = document.querySelector('#gold-menu [data-beats-nav]');
  if (!submenu) return;
  const collections = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
  const links = [['beats.html', 'Free Beats & Licensing'], ['beat-catalog.html', 'Full Beat Catalog'], ...collections.map(n => [`beats-${n}.html`, `Beats ${n}`])];
  submenu.replaceChildren(...links.map(([href, label]) => {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = label;
    return a;
  }));
})();
