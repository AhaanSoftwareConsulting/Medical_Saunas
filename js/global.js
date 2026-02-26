let products = [];
  const CART_KEY = "offcanvas_cart";

  function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartBadge();
    renderCart();
  }

  function addToCart(product) {
    const cart = getCart();
    const item = cart.find(i => i.id === product.id);

    if (item) {
      item.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }

    saveCart(cart);
  }

  function updateQty(id, change) {
    let cart = getCart()
      .map(item =>
        item.id === id ? { ...item, qty: item.qty + change } : item
      )
      .filter(item => item.qty > 0);

    saveCart(cart);
  }

  function renderCart() {
    const container = document.getElementById("cartItems");
    const totalEl = document.getElementById("cartTotal");

    if (!container) return;

    const cart = getCart();
    container.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
      total += 18599 * item.qty;

      container.innerHTML += `
        <div class="flex gap-4 items-center py-3 border-b">
  <img
    src="./images/image4"
    class="w-14 h-14 object-cover rounded-md"
  />

  <div class="flex-1">
    <h4 class="font-medium text-sm">Medical-Hot-Spring</h4>
    <p class="text-sm text-gray-500">$18599</p>

    <div class="flex items-center gap-3 mt-2">
      <button onclick="updateQty(${item.id}, -1)"
        class="w-8 h-8 flex items-center justify-center border rounded-full">
        −
      </button>

      <span class="min-w-[20px] text-center">${item.qty}</span>

      <button onclick="updateQty(${item.id}, 1)"
        class="w-8 h-8 flex items-center justify-center border rounded-full">
        +
      </button>
    </div>
  </div>
</div>

      `;
      
    });

    totalEl.textContent = `$${total.toLocaleString()}`;
  }

  function updateCartBadge() {
    const count = getCart().reduce((sum, item) => sum + item.qty, 0);

    document.querySelectorAll(".cart-count").forEach(badge => {
      if (count > 0) {
        badge.textContent = count;
        badge.classList.remove("hidden");
      } else {
        badge.classList.add("hidden");
      }
    });
  }

  function openCart() {
    document.getElementById("cartDrawer").classList.remove("translate-x-full");
    document.getElementById("cartOverlay").classList.remove("hidden");
    renderCart();
  }

  function closeCart() {
    document.getElementById("cartDrawer").classList.add("translate-x-full");
    document.getElementById("cartOverlay").classList.add("hidden");
  }

  document.addEventListener("DOMContentLoaded", updateCartBadge);
