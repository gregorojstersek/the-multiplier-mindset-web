const reviews = document.querySelector('.more-reviews');
reviews.addEventListener('toggle', () => {
  if (reviews.open && reviews.getBoundingClientRect().top > window.innerHeight / 2) {
    reviews.scrollIntoView({ block: 'start' });
  }
});

for (const opener of document.querySelectorAll('button[aria-controls]')) {
  const panel = document.getElementById(opener.getAttribute('aria-controls'));
  opener.addEventListener('click', () => {
    panel.showModal();
    panel.scrollTop = 0;
  });
  panel.addEventListener('click', (event) => {
    if (event.target === panel) panel.close();
  });
}
