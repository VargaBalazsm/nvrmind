document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;

  // Hamburger menü
  document.getElementById('openBtn')?.addEventListener('click', () => body.classList.add('menu-open'));
  document.getElementById('closeBtn')?.addEventListener('click', () => body.classList.remove('menu-open'));
  document.getElementById('overlay')?.addEventListener('click', () => body.classList.remove('menu-open'));

  // Dropdownok
  document.querySelectorAll('.arrow').forEach(arrow => {
    arrow.addEventListener('click', () => arrow.closest('.dropdown').classList.toggle('open'));
  });

  // Footer betöltése, utána a hírlevél és az évszám
  fetch('footer.html')
    .then(res => {
      if (!res.ok) throw new Error('footer.html nem található');
      return res.text();
    })
    .then(html => {
      document.getElementById('footer').innerHTML = html;
      initFooter();
    })
    .catch(err => console.warn(err));

  function initFooter() {
    const year = document.getElementById('nvrYear');
    if (year) year.textContent = new Date().getFullYear();

    const form = document.getElementById('nvrNewsletter');
    if (!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const email = document.getElementById('nvrEmail');
      const message = document.getElementById('nvrMessage');
      if (email.checkValidity()) {
        message.textContent = 'Köszönjük! A feliratkozás funkciót még össze kell kötni.';
        email.value = '';
      }
    });
  }
});