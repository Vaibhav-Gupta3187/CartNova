// js/main.js
const featuredContainer = document.getElementById("featured-products");

function displayFeatured(products) {
  featuredContainer.innerHTML = products
    .slice(0, 4)
    .map(
      (p) => `
    <div class="product-card">
      <img src="${p.images[0]}" alt="${p.name}" />
      <h3>${p.name}</h3>
      <p>₹${p.price} <span style="color:red">-${p.discount}%</span></p>
      <button onclick="addToCart('${p.id}')">Add to Cart</button>
    </div>
  `
    )
    .join("");
}

function addToCart(productId) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const product = products.find((p) => p.id === productId);
  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} added to cart!`);
}

displayFeatured(products);
