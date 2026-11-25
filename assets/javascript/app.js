document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;

  document.getElementById('openBtn')?.addEventListener('click', () => body.classList.add('menu-open'));
  document.getElementById('closeBtn')?.addEventListener('click', () => body.classList.remove('menu-open'));
  document.getElementById('overlay')?.addEventListener('click', () => body.classList.remove('menu-open'));

  document.querySelectorAll('.arrow').forEach(arrow => {
    arrow.addEventListener('click', () => arrow.closest('.dropdown').classList.toggle('open'));
  });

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

let products = [];

const statusElement = document.querySelector("#status-message");
const productListElement = document.querySelector("#product-list");




async function loadProducts() {
  try {
    const response = await fetch("/products.json");
    products = await response.json();

    if (products.length == 0) {
      statusElement.innerHTML = ("✖ Nincs megjeleníthető adat! ✖");
    }
    else {
      statusElement.innerHTML = ("✔ Adatok betöltése sikeres! ✔");
    }
    renderCards();
    // getSelectedCategory();

  } catch (error) {
    statusElement.innerHTML = ("Hiba az adatok betöltése során...");

    console.error(error);
  }
}
function renderCards(categorie = 'all', searchFilter = "none") {
  productListElement.innerHTML = '';

  let filteredList = products;

  if (categorie == 'all') {
    filteredList = products;
  }
  else {
    filteredList = searchCards(categorie);
  }

  if (searchFilter == "none") {
    filteredList = filteredList;
  }
  else {
    filteredList = filteredList.filter(item => item.name.toLowerCase().includes(searchFilter));
  }


  filteredList.forEach(i => {
    const div = document.createElement("div");

    div.innerHTML = `
        <div class="card card-section">
            <div class="card-body">
                <h5 class="card-title">${i.name}</h5>

                <img 
                    src="${i.image}" 
                    alt="${i.name}" 
                    class="img-fluid"
                >

                <p class="card-text">
                    Kategória: ${i["product-type"]}
                </p>

                <p class="card-text">
                    Szín: ${i.color}
                </p>

                <p class="card-text">
                    Méret: ${i.size}
                </p>

                <p class="card-text">
                    Mennyiség: ${i.quantity} db
                </p>

                <p class="card-text">
                    ${i.description}
                </p>

                <button class="btn btn-primary">
                    ${i.price} Ft
                </button>

                <button 
                    class="btn btn-primary"
                    onclick="AddToCart(${i.id})"
                >
                    <i class="bi bi-bag-plus"></i> Kosár
                </button>
            </div>
        </div>
    `;
    productListElement.append(div);
  })

}
loadProducts();