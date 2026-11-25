const body = document.body;

// open / close the menu
document.getElementById('openBtn').onclick = () => body.classList.add('menu-open');
document.getElementById('closeBtn').onclick = () => body.classList.remove('menu-open');
document.getElementById('overlay').onclick = () => body.classList.remove('menu-open');

// open / close the submenus
document.querySelectorAll('.arrow').forEach(arrow => {
  arrow.onclick = () => arrow.closest('.dropdown').classList.toggle('open');
});
