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






  //FOOTER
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
