let products = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const body = document.body;
const statusElement = document.querySelector("#status-message");
const productListElement = document.querySelector("#product-list");
const cartElement = document.querySelector(".cart");
const cartCountElement = document.querySelector(".cart-count");
const sortSelectElement = document.querySelector("#sort-select");
const categorySelectElement = document.querySelector("#category-select");
const searchBar = document.querySelector("#search-input");
const cartListElement = document.querySelector("#cart-list");
const cartStatusElement = document.querySelector("#cartstatus-message");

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
    if (typeof initFooter === "function") initFooter();
  })
  .catch(err => console.warn(err));

let huftousd = 0.0027;
async function fetchExchangeRate() {
  try {
    const response = await fetch('https://api.exchangerate-api.com/v4/latest/HUF');
    const data = await response.json();
    huftousd = data.rates.USD;
    showCart();
  } catch (error) {
    console.error('Error fetching exchange rate:', error);
  }
};
fetchExchangeRate();

async function loadProducts() {
  const response = await fetch("/products.json");
  products = await response.json();

  if (productListElement) {
    renderCards(productListElement.dataset.category || "all");
    await fillCategories();
  }

  showCart();
}

function renderCards(category = "all", searchFilter = "") {

    productListElement.innerHTML = "";

    let filteredList = [...products];

    if (category !== "all") {
        filteredList = filteredList.filter(product =>
            product.category?.toLowerCase() === category.toLowerCase()
        );
    }

    if (searchFilter !== "") {
        filteredList = filteredList.filter(product =>
            product.name.toLowerCase().includes(searchFilter.toLowerCase())
        );
    }

    if (filteredList.length === 0) {
        statusElement.textContent = "No products found.";
        return;
    }

    statusElement.textContent = `${filteredList.length} products found`;

    filteredList.forEach(i => {

        const div = document.createElement("div");
        div.className = "product-card";

        div.innerHTML = `
            <div class="product-img">
                <img src="${i.image}" alt="${i.name}" loading="lazy">

                <button class="add-btn"
                    onclick="AddToCart(${i.id})"
                    aria-label="Add to cart">
                    <i class="fa-solid fa-bag-shopping"></i>
                </button>
            </div>

            <h3 class="product-name">${i.name}</h3>

            <div class="product-price">
                <span class="price-usd">
                    ${(i.price * huftousd).toFixed(2)} $
                </span>

                <span class="price-now">${i.price} Ft</span>

                ${i.oldPrice ? `<span class="price-old">${i.oldPrice} Ft</span>` : ''}
            </div>
        `;

        productListElement.append(div);
    });
}

function updateCartCount() {
  if (!cartCountElement) return;
  cartCountElement.textContent = cart.length;
  if (cart.length > 0) {
    cartElement.classList.add("has-items");
  } else {
    cartElement.classList.remove("has-items");
  }
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  showCart();
}

function AddToCart(productId) {
  const product = products.find(p => p.id == productId);
  const inCart = cart.filter(p => p.id == productId).length;

  if (product.quantity == undefined || inCart < product.quantity) {
    cart.push(product);
    saveCart();
  }
}

function removeOne(productId) {
  const index = cart.findIndex(p => p.id == productId);
  cart.splice(index, 1);
  saveCart();
}

function removeAll(productId) {
  cart = cart.filter(p => p.id != productId);
  saveCart();
}

function showCart() {
  if (!cartListElement) return;

  if (cart.length == 0) {
    cartStatusElement.textContent = "Your cart is empty.";
    cartListElement.innerHTML = '<a class="cart-continue" href="/products.html">Continue shopping</a>';
    return;
  }

  cartStatusElement.textContent = "Items in your cart: " + cart.length;
  cartListElement.innerHTML = "";

  let total = 0;
  const shown = [];

  for (const product of cart) {
    total += Number(product.price);

    if (shown.includes(product.id)) continue;
    shown.push(product.id);

    const db = cart.filter(p => p.id == product.id).length;

    cartListElement.innerHTML += `
      <div class="cart-item">
        <img src="${product.image}" alt="${product.name}">
        <div class="cart-info">
          <h3 class="product-name">${product.name}</h3>
          <div class="product-price">${Number(product.price).toLocaleString("en-US")} Ft</div>
        </div>
        <div class="cart-qty">
          <button onclick="removeOne(${product.id})">-</button>
          <span>${db}</span>
          <button onclick="AddToCart(${product.id})">+</button>
        </div>
        <button class="cart-remove" onclick="removeAll(${product.id})">X</button>
      </div>`;
  }

  cartListElement.innerHTML += `
    <div class="cart-total">
      <span>Total</span>
      <span>${total.toLocaleString("en-US")} Ft (${(total * huftousd).toFixed(2)} $)</span>
    </div>`;
}

cartElement?.addEventListener("click", () => {
  window.location.href = "/cart.html";
});

async function sortElements(){
  const selectedElemenet = sortSelectElement.value;
  if (selectedElemenet == "price-asc") {
    const res = await fetch("/orderbyAscending");
    products = await res.json()
    renderCards(productListElement.dataset.category || "all");
    return;
  }
  if(selectedElemenet == "price-desc"){
    const res = await fetch("/orderbyDescending");
    products = await res.json()
    renderCards(productListElement.dataset.category || "all");
    return;
  }
  if(selectedElemenet == "name-asc"){
    const res = await fetch("/nameasc");
    products = await res.json()
    renderCards(productListElement.dataset.category || "all");
    return;
  }
}

sortSelectElement?.addEventListener('change', () => {
  sortElements();
});
categorySelectElement?.addEventListener("change", () => {
    renderCards(
        categorySelectElement.value,
        searchBar?.value.trim() || ""
    );
});

searchBar?.addEventListener("input", () => {
    renderCards(
        categorySelectElement.value,
        searchBar?.value.trim() || ""
    );
});
function getSelectedSort() {
  var value = sortSelectElement.value
  var text = sortSelectElement.options[sortSelectElement.selectedIndex].text;

}
async function searchCards(kategoria) {
    const response = await fetch("/searchcards")
    products = await response.json();
    return;
}
  
async function getCategories() {
    const response = await fetch("/getcategories");
    return await response.json();
}
async function fillCategories() {
    const categories = await getCategories();

    categorySelectElement.innerHTML = `
        <option value="all">All Categories</option>
    `;

    const uniqueCategories = [...new Set(categories)];

    uniqueCategories.forEach(category => {
        const option = document.createElement("option");

        option.value = category;
        option.textContent = category;

        categorySelectElement.appendChild(option);
    });

    categorySelectElement.value =
        productListElement.dataset.category || "all";
}
function getSelectedCategory() {
    var value = categorySelectElement.value;
    var text = categorySelectElement.options[categorySelectElement.selectedIndex].text;
    return value;
}

updateCartCount();
loadProducts();