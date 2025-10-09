const navToggle = document.querySelector('.nav__toggle');
const navList = document.querySelector('.nav__list');
const yearSpan = document.getElementById('year');

if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    const isOpen = navList.getAttribute('data-open') === 'true';
    navList.setAttribute('data-open', String(!isOpen));
    navToggle.setAttribute('aria-expanded', String(!isOpen));
  });
}

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Zamknij menu po wybraniu linku (na urządzeniach mobilnych)
navList?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navList.setAttribute('data-open', 'false');
    navToggle?.setAttribute('aria-expanded', 'false');
  });
});
