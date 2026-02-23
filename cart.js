// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add to cart
function addToCart(product) {
  cart.push(product);
  saveCart();
  updateCartCount();
}

// Save cart
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Update cart count (navbar badge)
function updateCartCount() {
  const cartCount = document.getElementById("cartCount");
  if (cartCount) {
    cartCount.textContent = cart.length;
  }
}

// Run on page load
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
});
