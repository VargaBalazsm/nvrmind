let products = [];
let cart = [];



let huftousd = 0.0027; // 1 HUF = 0.0027 USD
async function fetchExchangeRate() {
  try {
    const response = await fetch('https://api.exchangerate-api.com/v4/latest/HUF');
    const data = await response.json();
    huftousd = data.rates.USD;
  } catch (error) {
    console.error('Error fetching exchange rate:', error);
  }
};
fetchExchangeRate();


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


const body = document.body;
const statusElement = document.querySelector("#status-message");
const productListElement = document.querySelector("#product-list");
const cartElement = document.querySelector(".cart");
const cartCountElement = document.querySelector(".cart-count");
const sortSelectElement = document.querySelector("#sort-select");
const categorySelectElement = document.querySelector("#category-select");


document.getElementById('openBtn')?.addEventListener('click', () => body.classList.add('menu-open'));
document.getElementById('closeBtn')?.addEventListener('click', () => body.classList.remove('menu-open'));
document.getElementById('overlay')?.addEventListener('click', () => body.classList.remove('menu-open'));

document.querySelectorAll('.arrow').forEach(arrow => {
  arrow.addEventListener('click', () => arrow.closest('.dropdown').classList.toggle('open'));
});


async function loadProducts() {
  try {
    const response = await fetch("/products.json");
    products = await response.json();

    if (products.length == 0) {
      statusElement.innerHTML = ("No products available.");
    }
    else {
      statusElement.innerHTML = ("All products are loaded in");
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
    return;
  }

  if (searchFilter == "none") {
    filteredList = filteredList;
  }
  else {
    filteredList = filteredList.filter(item => item.name.toLowerCase().includes(searchFilter));
  }


  filteredList.forEach(i => {
    const div = document.createElement("div");
    div.className = "product-card";

    div.innerHTML = `
    <div class="product-img">
      ${i.oldPrice ? '<span class="badge-sale">SALE</span>' : ''}
      <img src="${i.image}" alt="${i.name}" loading="lazy">
      <button class="add-btn" onclick="AddToCart(${i.id})" aria-label="Add to cart">
        <i class="fa-solid fa-bag-shopping"></i>
      </button>
    </div>
    <h3 class="product-name">${i.name}</h3>
    <div class="product-price">
      </span><span class="price-usd">${(i.price * huftousd).toFixed(2)} $</span> <span class="price-now">${i.price} Ft
      ${i.oldPrice ? `<span class="price-old">${i.oldPrice} Ft</span>` : ''}
    </div>
  `;
    productListElement.append(div);
  });

}


function updateCartCount() {
  cartCountElement.textContent = cart.length;
  if (cart.length > 0) {
    cartElement.classList.add("has-items");
  } else {
    cartElement.classList.remove("has-items");
  }
};
async function AddToCart(productId) {
  const product = products.find(p => p.id === productId);
  const isAvailable = await checkQuantity(productId);
  if (isAvailable) {
    cart.push(product);
    updateCartCount();
  }
};

async function checkQuantity(productId) {
  const product = products.find(p => p.id === productId);
  const quantityInCart = cart.filter(p => p.id === productId).length;
  return quantityInCart < product.quantity;
}
async function sortElements(){
  const selectedElemenet = sortSelectElement.value;
  if (selectedElemenet == "price-asc") {
    const res = await fetch("/orderbyAscending");
    products = await res.json()
    renderCards()
    return;
  }
  if(selectedElemenet == "price-desc"){
    const res = await fetch("/orderbyDescending");
    products = await res.json()
    renderCards()
    return;
  }
  if(selectedElemenet == "name-asc"){
    const res = await fetch("/nameasc");
    products = await res.json()
    renderCards()
    return;
  }
}

sortSelectElement.addEventListener('change', () => {
  sortElements();
});

function getSelectedSort() {
  var value = sortSelectElement.value
  var text = sortSelectElement.options[sortSelectElement.selectedIndex].text;

}
function getCategories() {



}


















loadProducts();
