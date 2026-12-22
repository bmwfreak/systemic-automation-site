// Standard ist hell. Laeuft Dark Reader, eigene dunkle Fassung zeigen und seine Umfaerbung sperren.
(function () {
  const root = document.documentElement;
  const observer = new MutationObserver(check);
  function check() {
    if (root.getAttribute('data-darkreader-scheme') !== 'dark') return;
    observer.disconnect();
    root.classList.add('dark');
    const lock = document.createElement('meta');
    lock.name = 'darkreader-lock';
    document.head.appendChild(lock);
  }
  observer.observe(root, { attributes: true, attributeFilter: ['data-darkreader-scheme'] });
  check();
})();
