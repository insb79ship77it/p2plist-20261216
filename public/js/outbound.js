// public/js/outbound.js
(() => {
  function openLoadingWindow(joinKey) {
    if (!joinKey) return;
    try {
      localStorage.setItem('pending_join_key', joinKey);
    } catch (_) {}

    const loadingUrl = `/loading/?join=${encodeURIComponent(joinKey)}`;
    window.open(loadingUrl, '_blank', 'noopener,noreferrer');
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('.outbound-trigger');
    if (!trigger) return;
    event.preventDefault();
    openLoadingWindow(trigger.getAttribute('data-join'));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const trigger = event.target.closest('.outbound-trigger');
    if (!trigger) return;
    event.preventDefault();
    openLoadingWindow(trigger.getAttribute('data-join'));
  });
})();
