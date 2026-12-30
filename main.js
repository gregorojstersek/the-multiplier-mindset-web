for (const opener of document.querySelectorAll('[data-open]')) {
  const panel = document.getElementById(opener.dataset.open);
  opener.setAttribute('aria-controls', panel.id);
  opener.addEventListener('click', () => {
    panel.showModal();
    panel.scrollTop = 0;
  });
}
for (const panel of document.querySelectorAll('dialog')) {
  panel.addEventListener('click', (event) => {
    if (event.target === panel) panel.close();
  });
}
