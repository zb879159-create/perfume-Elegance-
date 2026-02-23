// PRODUCTS DATA
const products = [
  {
    id: 1,
    name: "Zahra",
    category: "Women",
    price: 189,
    originalPrice: 220,
    image: "./images/tp4.jpg",
    notes: "Rose, Peony, White Musk",
    rating: 4.9,
    reviews: 234,
    size: "100ml",
    inStock: true,
    isBestSeller: true,
    isNew: false,
    desc: "A timeless floral masterpiece that captures the essence of eternal romance.",
  },
  {
    id: 2,
    name: "Ambre Noir",
    category: "Men",
    price: 225,
    originalPrice: null,
    image: "./images/men5.jpg",
    notes: "Amber, Oud, Sandalwood",
    rating: 4.8,
    reviews: 189,
    size: "100ml",
    inStock: true,
    isBestSeller: false,
    isNew: true,
    desc: "An intoxicating journey through ancient spice routes.",
  },
  {
    id: 3,
    name: "Lavande Rêve",
    category: "Men",
    price: 165,
    originalPrice: null,
    image: "./images/men1.jpg",
    notes: "Lavender, Jasmine, Vanilla",
    rating: 4.7,
    reviews: 156,
    size: "75ml",
    inStock: true,
    isBestSeller: false,
    isNew: false,
    desc: "A dreamy escape to Provence lavender fields at twilight.",
  },
  {
    id: 4,
    name: "Ocean Breeze",
    category: "Men",
    price: 195,
    originalPrice: null,
    image: "./images/men2.jpg",
    notes: "Sea Salt, Citrus, Cedar",
    rating: 4.6,
    reviews: 98,
    size: "100ml",
    inStock: true,
    isBestSeller: false,
    isNew: true,
    desc: "Capture the essence of coastal freedom.",
  },
  {
    id: 5,
    name: "Emerald Essence",
    category: "Women",
    price: 245,
    originalPrice: null,
    image: "./images/women1.jpg",
    notes: "Green Tea, Bergamot, Vetiver",
    rating: 4.9,
    reviews: 312,
    size: "100ml",
    inStock: true,
    isBestSeller: true,
    isNew: false,
    desc: "An ode to nature's elegance.",
  },
  {
    id: 6,
    name: "Autumn Glow",
    category: "Women",
    price: 175,
    originalPrice: 200,
    image: "./images/women2.jpg",
    notes: "Cinnamon, Tonka, Tobacco",
    rating: 4.5,
    reviews: 87,
    size: "75ml",
    inStock: true,
    isBestSeller: false,
    isNew: false,
    desc: "Embrace the warmth of golden autumn days.",
  },
  {
    id: 7,
    name: "Blush Romance",
    category: "Women",
    price: 199,
    originalPrice: null,
    image: "./images/women3.jpg",
    notes: "Pink Pepper, Rose, Musk",
    rating: 4.8,
    reviews: 201,
    size: "100ml",
    inStock: true,
    isBestSeller: false,
    isNew: true,
    desc: "A modern love story in a bottle.",
  },
  {
    id: 8,
    name: "Midnight Velvet",
    category: "Men",
    price: 275,
    originalPrice: null,
    image: "./images/men3.jpg",
    notes: "Leather, Black Pepper, Incense",
    rating: 4.9,
    reviews: 276,
    size: "100ml",
    inStock: false,
    isBestSeller: true,
    isNew: false,
    desc: "The essence of nocturnal sophistication.",
  },
];

// STATE
let cart = JSON.parse(localStorage.getItem("cart")) || [];let currentFilter = "all";
let currentSort = "featured";
let selectedProduct = null;
let modalQty = 1;
let selectedSize = "100ml";

// DOM ELEMENTS
const navbar = document.getElementById("navbar");
const cartBtn = document.getElementById("cartBtn");
const cartCount = document.getElementById("cartCount");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const mobileMenuClose = document.getElementById("mobileMenuClose");
const mobileOverlay = document.getElementById("mobileOverlay");
const productsGrid = document.getElementById("productsGrid");
const resultsCount = document.getElementById("resultsCount");
const sortSelect = document.getElementById("sortSelect");
const filterBtns = document.querySelectorAll(".filter-btn");
const productModal = document.getElementById("productModal");
const modalClose = document.getElementById("modalClose");
const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");
const cartClose = document.getElementById("cartClose");
const cartEmpty = document.getElementById("cartEmpty");
const cartItems = document.getElementById("cartItems");
const cartSummary = document.getElementById("cartSummary");
const cartTotalItems = document.getElementById("cartTotalItems");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartTotal = document.getElementById("cartTotal");
const clearCartBtn = document.getElementById("clearCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutOverlay = document.getElementById("checkoutOverlay");
const checkoutClose = document.getElementById("checkoutClose");
const orderItems = document.getElementById("orderItems");
const orderSubtotal = document.getElementById("orderSubtotal");
const orderTax = document.getElementById("orderTax");
const orderTotal = document.getElementById("orderTotal");
const placeOrderBtn = document.getElementById("placeOrderBtn");
const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");

// NAVBAR SCROLL
window.addEventListener("scroll", () =>
  navbar.classList.toggle("scrolled", window.scrollY > 50),
);

// MOBILE MENU
mobileMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.add("active");
  mobileOverlay.classList.add("active");
});
const closeMobileMenu = () => {
  mobileMenu.classList.remove("active");
  mobileOverlay.classList.remove("active");
};
mobileMenuClose.addEventListener("click", closeMobileMenu);
mobileOverlay.addEventListener("click", closeMobileMenu);

// TOAST
function showToast(message) {
  toastMessage.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

// RENDER STARS
function renderStars(rating, large = false) {
  const size = large ? "width: 16px; height: 16px;" : "";
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    stars += `<svg class="star ${i <= Math.floor(rating) ? "filled" : ""}" style="${size}" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>`;
  }
  return stars;
}

// RENDER PRODUCTS
function renderProducts() {
      if (!productsGrid || !resultsCount) return;
  let filteredProducts = [...products];
  if (currentFilter !== "all")
    filteredProducts = filteredProducts.filter(
      (p) => p.category.toLowerCase() === currentFilter,
    );
  switch (currentSort) {
    case "price-low":
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      filteredProducts.sort((a, b) => b.rating - a.rating);
      break;
    case "newest":
      filteredProducts.sort((a, b) => b.isNew - a.isNew);
      break;
    default:
      filteredProducts.sort((a, b) => b.isBestSeller - a.isBestSeller);
  }
  resultsCount.textContent = `Showing ${filteredProducts.length} of ${products.length} products`;
  productsGrid.innerHTML = filteredProducts
    .map(
      (product) => `
                <div class="product-card" onclick="openProductModal(${product.id})">
                    <div class="product-image-wrapper">
                        <img src="${product.image}" alt="${product.name}" class="product-image">
                        <div class="product-image-overlay"></div>
                        <div class="product-badges">
                            ${product.isNew ? '<span class="badge badge-new">NEW</span>' : ""}
                            ${product.isBestSeller ? '<span class="badge badge-bestseller">BESTSELLER</span>' : ""}
                            ${product.originalPrice ? '<span class="badge badge-sale">SALE</span>' : ""}
                        </div>
                        <div class="out-of-stock-overlay ${!product.inStock ? "show" : ""}"><span class="out-of-stock-text">Out of Stock</span></div>
                        <button class="quick-view-btn" onclick="event.stopPropagation(); openProductModal(${product.id})">Quick View</button>
                    </div>
                    <div class="product-info">
                        <div class="product-rating">${renderStars(product.rating)}<span class="rating-count">(${product.reviews})</span></div>
                        <p class="product-category">${product.category} · ${product.size}</p>
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-notes">${product.notes}</p>
                        <div class="product-price-row">
                            <span class="product-price">$${product.price}</span>
                            ${product.originalPrice ? `<span class="product-original-price">$${product.originalPrice}</span>` : ""}
                        </div>
                        <button class="add-to-cart-btn" onclick="event.stopPropagation(); quickAddToCart(${product.id})" ${!product.inStock ? "disabled" : ""}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                            <span>${product.inStock ? "Add to Cart" : "Out of Stock"}</span>
                        </button>
                    </div>
                </div>
            `,
    )
    .join("");
}

// PRODUCT MODAL
function openProductModal(productId) {
  selectedProduct = products.find((p) => p.id === productId);
  if (!selectedProduct) return;
  modalQty = 1;
  selectedSize = selectedProduct.size;
  document.getElementById("modalImage").src = selectedProduct.image;
  document.getElementById("modalImage").alt = selectedProduct.name;
  document.getElementById("modalCategory").textContent =
    `${selectedProduct.category} · Eau de Parfum`;
  document.getElementById("modalName").textContent = selectedProduct.name;
  document.getElementById("modalRating").innerHTML =
    `${renderStars(selectedProduct.rating, true)}<span>(${selectedProduct.reviews} reviews)</span>`;
  document.getElementById("modalPrice").textContent =
    `$${selectedProduct.price}`;
  document.getElementById("modalOriginalPrice").textContent =
    selectedProduct.originalPrice ? `$${selectedProduct.originalPrice}` : "";
  document.getElementById("modalOriginalPrice").style.display =
    selectedProduct.originalPrice ? "inline" : "none";
  document.getElementById("modalDesc").textContent = selectedProduct.desc;
  document.getElementById("modalNotes").textContent = selectedProduct.notes;
  document.getElementById("modalQtyValue").textContent = modalQty;
  let badges = "";
  if (selectedProduct.isNew)
    badges += '<span class="badge badge-new">NEW</span>';
  if (selectedProduct.isBestSeller)
    badges += '<span class="badge badge-bestseller">BESTSELLER</span>';
  if (selectedProduct.originalPrice)
    badges += '<span class="badge badge-sale">SALE</span>';
  document.getElementById("modalBadges").innerHTML = badges;
  const sizes = ["30ml", "50ml", "75ml", "100ml"];
  document.getElementById("sizeOptions").innerHTML = sizes
    .map(
      (s) =>
        `<button class="size-option ${s === selectedSize ? "active" : ""}" onclick="selectSize('${s}')">${s}</button>`,
    )
    .join("");
  const addBtn = document.getElementById("modalAddBtn");
  if (selectedProduct.inStock) {
    addBtn.disabled = false;
    addBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg><span>Add to Cart</span>`;
  } else {
    addBtn.disabled = true;
    addBtn.innerHTML = "<span>Out of Stock</span>";
  }
  productModal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeProductModal() {
  productModal.classList.remove("active");
  document.body.style.overflow = "";
}

function selectSize(size) {
  selectedSize = size;
  document
    .querySelectorAll(".size-option")
    .forEach((btn) => btn.classList.toggle("active", btn.textContent === size));
}

document.getElementById("modalQtyMinus").addEventListener("click", () => {
  if (modalQty > 1) {
    modalQty--;
    document.getElementById("modalQtyValue").textContent = modalQty;
  }
});
document.getElementById("modalQtyPlus").addEventListener("click", () => {
  if (modalQty < 10) {
    modalQty++;
    document.getElementById("modalQtyValue").textContent = modalQty;
  }
});

document.getElementById("modalAddBtn").addEventListener("click", () => {
  if (!selectedProduct || !selectedProduct.inStock) return;
  const existingIndex = cart.findIndex(
    (i) => i.id === selectedProduct.id && i.size === selectedSize,
  );
  if (existingIndex > -1) {
    cart[existingIndex].quantity += modalQty;
  } else {
    cart.push({ ...selectedProduct, size: selectedSize, quantity: modalQty });
  }
  updateCart();
  closeProductModal();
  showToast(`${selectedProduct.name} added to cart!`);
  openCart();
});

modalClose.addEventListener("click", closeProductModal);
productModal.addEventListener("click", (e) => {
  if (e.target === productModal) closeProductModal();
});

// CART FUNCTIONS
function quickAddToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product || !product.inStock) return;
  const btn = event.currentTarget;
  btn.disabled = true;
  btn.innerHTML = '<div class="spinner"></div><span>Adding...</span>';
  setTimeout(() => {
    const existingIndex = cart.findIndex((i) => i.id === product.id);
    if (existingIndex > -1) {
      cart[existingIndex].quantity++;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    updateCart();
    btn.classList.add("added");
    btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg><span>Added!</span>`;
    showToast(`${product.name} added to cart!`);
    setTimeout(() => {
      btn.classList.remove("added");
      btn.disabled = false;
      btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg><span>Add to Cart</span>`;
    }, 2000);
  }, 500);
}

function updateCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  cartCount.textContent = totalItems;
  cartTotalItems.textContent = totalItems;
  cartCount.classList.toggle("hidden", totalItems === 0);
  cartCount.classList.add("pulse");
  setTimeout(() => cartCount.classList.remove("pulse"), 500);
  if (cart.length === 0) {
    cartEmpty.style.display = "flex";
    cartItems.style.display = "none";
    cartSummary.style.display = "none";
  } else {
    cartEmpty.style.display = "none";
    cartItems.style.display = "block";
    cartSummary.style.display = "block";
    cartItems.innerHTML = cart
      .map(
        (item, index) => `
                    <div class="cart-item">
                        <div class="cart-item-image"><img src="${item.image}" alt="${item.name}"></div>
                        <div class="cart-item-details">
                            <h4 class="cart-item-name">${item.name}</h4>
                            <p class="cart-item-size">${item.size}</p>
                            <p class="cart-item-price">$${item.price}</p>
                            <div class="cart-item-actions">
                                <button class="qty-btn" onclick="updateCartQty(${index}, -1)">-</button>
                                <span class="cart-item-qty">${item.quantity}</span>
                                <button class="qty-btn" onclick="updateCartQty(${index}, 1)">+</button>
                            </div>
                        </div>
                        <button class="remove-btn" onclick="removeCartItem(${index})">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                    </div>
                `,
      )
      .join("");
    cartSubtotal.textContent = `$${totalPrice.toFixed(2)}`;
    cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
  }
}

function updateCartQty(index, change) {
  cart[index].quantity += change;
  if (cart[index].quantity < 1) cart.splice(index, 1);
  updateCart();
}
function removeCartItem(index) {
  cart.splice(index, 1);
  updateCart();
}
function openCart() {
  cartSidebar.classList.add("active");
  cartOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  cartSidebar.classList.remove("active");
  cartOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

cartBtn.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
clearCartBtn.addEventListener("click", () => {
  cart = [];
  updateCart();
  showToast("Cart cleared");
});

// CHECKOUT
function openCheckout() {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const tax = subtotal * 0.08;
  const total = subtotal + tax;
  orderItems.innerHTML = cart
    .map(
      (item) => `
                <div class="order-item">
                    <div class="order-item-image"><img src="${item.image}" alt="${item.name}"></div>
                    <div class="order-item-info">
                        <p class="order-item-name">${item.name}</p>
                        <p class="order-item-qty">Qty: ${item.quantity} · ${item.size}</p>
                    </div>
                    <span class="order-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            `,
    )
    .join("");
  orderSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  orderTax.textContent = `$${tax.toFixed(2)}`;
  orderTotal.textContent = `$${total.toFixed(2)}`;
  closeCart();
  checkoutOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeCheckout() {
  checkoutOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

checkoutBtn.addEventListener("click", openCheckout);
checkoutClose.addEventListener("click", closeCheckout);

document.querySelectorAll(".payment-option").forEach((option) => {
  option.addEventListener("click", () => {
    document
      .querySelectorAll(".payment-option")
      .forEach((o) => o.classList.remove("active"));
    option.classList.add("active");
  });
});

placeOrderBtn.addEventListener("click", () => {
  placeOrderBtn.innerHTML = '<div class="spinner"></div> Processing...';
  setTimeout(() => {
    cart = [];
    updateCart();
    closeCheckout();
    showToast("Order placed successfully!");
    placeOrderBtn.innerHTML = "Place Order";
  }, 2000);
});

// FILTERS & SORT
if (filterBtns.length > 0) {
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderProducts();
  });
});
};
if (sortSelect) {
  sortSelect.addEventListener("change", (e) => {
    currentSort = e.target.value;
    renderProducts();
  });
}
// INITIALIZE
if (productsGrid) {
  renderProducts();
}

updateCart();
const contactBtn = document.getElementById("contactBtn");
const signinModal = document.getElementById("signinModal");
const modalOverlay = document.getElementById("modalOverlay");
const closeSignin = document.getElementById("closeSignin");

// Open modal
contactBtn.addEventListener("click", () => {
  signinModal.classList.add("active");
  modalOverlay.classList.add("active");
});

// Close modal via 'X'
closeSignin.addEventListener("click", () => {
  signinModal.classList.remove("active");
  modalOverlay.classList.remove("active");
});

// Close on overlay click
modalOverlay.addEventListener("click", () => {
  signinModal.classList.remove("active");
  modalOverlay.classList.remove("active");
});
// if (contactBtn) {
//   contactBtn.addEventListener("click", () => {
//     signinModal.classList.add("active");
//     modalOverlay.classList.add("active");
//   });
// }
function addToCart(product) {
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}
function updateCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}
console.log("Shipping JS Connected");