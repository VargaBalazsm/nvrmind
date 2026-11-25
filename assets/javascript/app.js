fetch("navbar.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("navbar").innerHTML = data;
  });
fetch("footer.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("footer").innerHTML = data;
  });



const body = document.body;

document.getElementById('openBtn').onclick = () => body.classList.add('menu-open');
document.getElementById('closeBtn').onclick = () => body.classList.remove('menu-open');
document.getElementById('overlay').onclick = () => body.classList.remove('menu-open');

document.querySelectorAll('.arrow').forEach(arrow => {
  arrow.onclick = () => arrow.closest('.dropdown').classList.toggle('open');
});


const nvrYear = document.getElementById("nvrYear");
if (nvrYear) nvrYear.textContent = new Date().getFullYear();

const nvrNewsletter = document.getElementById("nvrNewsletter");
if (nvrNewsletter) {
  nvrNewsletter.addEventListener("submit", function (event) {
    event.preventDefault();
    const email = document.getElementById("nvrEmail");
    const message = document.getElementById("nvrMessage");

    if (email && email.checkValidity()) {
      message.textContent = "Köszönjük! A feliratkozás funkciót még össze kell kötni a webshop rendszerével.";
      email.value = "";
    }
  });
}
