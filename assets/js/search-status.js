// Says how many posts match, or that none do. PaperMod's search shows an
// empty list for both "no query" and "no match", and tells screen readers
// nothing. The status element has role="status", so screen readers read
// each change.
(() => {
  const input = document.getElementById('searchInput');
  const list = document.getElementById('searchResults');
  const status = document.getElementById('searchStatus');
  if (!input || !list || !status) return;

  let timer;

  const update = () => {
    const query = input.value.trim();
    const count = list.children.length;
    if (!query) {
      status.textContent = '';
    } else if (count === 0) {
      status.textContent = `No posts match "${query}".`;
    } else {
      status.textContent = count === 1 ? '1 post found.' : `${count} posts found.`;
    }
  };

  // The theme renders results 50 ms after the last key. A query with no
  // match after another with no match leaves the list unchanged, so the
  // observer alone would miss it.
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(update, 150);
  });
  // Escape clears the field without an input event.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setTimeout(update, 0);
  });
  new MutationObserver(update).observe(list, { childList: true });
})();
