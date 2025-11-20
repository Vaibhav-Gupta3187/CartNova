const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

// Render all products
function displayProducts(list) {
  grid.innerHTML = "";
  list.forEach(p => {
    grid.innerHTML += `
      <div class="product-card">
        <img src="${p.image}" alt="${p.name}">
        <div class="info">
          <h3>${p.name}</h3>
          <p class="price">₹${p.price}</p>
          <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    `;
  });
}

displayProducts(products);

// Filter by search or category
searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);

function applyFilters() {
  const searchValue = searchInput.value.toLowerCase();
  const categoryValue = categoryFilter.value;
  
  const filtered = products.filter(p => {
    const matchCategory = categoryValue === "all" || p.category === categoryValue;
    const matchSearch = p.name.toLowerCase().includes(searchValue);
    return matchCategory && matchSearch;
  });
  
  displayProducts(filtered);
}

// Add to Cart (localStorage)
function addToCart(id) {
  const product = products.find(p => p.id === id);
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} added to cart!`);
}

// Display products dynamically
function displayProducts(list) {
  grid.innerHTML = "";
  list.forEach(p => {
    grid.innerHTML += `
      <div class="product-card">
        <img src="${p.image}" alt="${p.name}">
        <div class="info">
          <h3>${p.name}</h3>
          <p class="price">₹${p.price}</p>
          <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    `;
  });
}

// Initialize all products
displayProducts(products);

// Filter Logic
searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);

function applyFilters() {
  const searchValue = searchInput.value.toLowerCase();
  const categoryValue = categoryFilter.value;

  const filtered = products.filter(p => {
    const matchesCategory = categoryValue === "all" || p.category === categoryValue;
    const matchesSearch = p.name.toLowerCase().includes(searchValue);
    return matchesCategory && matchesSearch;
  });

  displayProducts(filtered);
}

// Cart System using localStorage
function addToCart(id) {
  const product = products.find(p => p.id === id);
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} added to your cart!`);
}
