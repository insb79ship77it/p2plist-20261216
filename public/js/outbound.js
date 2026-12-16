// public/js/outbound.js
(() => {
  function openLoadingWindow(joinKey) {
    if (!joinKey) return;
    const loadingUrl = `/loading?join=${encodeURIComponent(joinKey)}`;
    const win = window.open(loadingUrl, '_blank', 'noopener,noreferrer');
    if (!win) {
      window.location.href = loadingUrl;
    }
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
