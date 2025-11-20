// Retrieve cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartItemsContainer = document.getElementById("cartItems");
const totalPriceElement = document.getElementById("totalPrice");

// Function to render cart items
function renderCart() {
  cartItemsContainer.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p class='empty-cart'>Your cart is empty 😔</p>";
    totalPriceElement.innerText = "0";
    return;
  }

  cart.forEach((item, index) => {
    total += item.price * (item.quantity || 1);

    cartItemsContainer.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-info">
          <h3>${item.name}</h3>
          <p>Price: ₹${item.price}</p>
        </div>
        <div class="cart-actions">
          <input type="number" min="1" value="${item.quantity || 1}" onchange="updateQuantity(${index}, this.value)">
          <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
        </div>
      </div>
    `;
  });

  totalPriceElement.innerText = total;
}

// Update quantity
function updateQuantity(index, qty) {
  cart[index].quantity = parseInt(qty);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// Remove product
function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// Checkout button
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
  } else {
    alert("Proceeding to checkout... Thank you for shopping with ShopVerse 🛍️");
    localStorage.removeItem("cart");
    renderCart();
  }
});

// Initialize
renderCart();
