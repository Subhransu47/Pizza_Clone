// ================== CART.JS ==================
const CART_KEY = "dominos-cart";
let cart = {};

// ---------------- LOAD / SAVE ----------------
function loadCart() {
  cart = JSON.parse(localStorage.getItem(CART_KEY)) || {};
}
// ---------------- COUPONS ----------------
const AVAILABLE_COUPONS = [
  { code: "GET30", discount: 30, minAmount: 199 },
  { code: "GET50", discount: 50, minAmount: 399 },
  { code: "PIZZA99", discount: 99, minAmount: 599 }
];

// ---------------- AUTO REMOVE COUPON IF CART EMPTY ----------------
function autoRemoveCouponIfEmpty() {
  if (Object.keys(cart).length === 0) {
    if (localStorage.getItem("applied-coupon")) {
      localStorage.removeItem("applied-coupon");
      showToast("Coupon removed – cart is empty");
    }
  }
}


function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));

  autoRemoveCouponIfEmpty(); 
  validateCouponMinAmount();

  renderAll();
  handleSetLocationButton();
}




// ---------------- CALCULATIONS ----------------
function itemsTotal() {
  return Object.values(cart).reduce((s, i) => s + i.qty * i.price, 0);
}
function itemsCount() {
  return Object.values(cart).reduce((s, i) => s + i.qty, 0);
}
function taxAmount() {
  return Math.round(itemsTotal() * 0.12);
}
function grandTotal() {
  return itemsTotal() + taxAmount() - couponDiscount();
}
// ---------------- COUPON ----------------
function getCoupon() {
  return JSON.parse(localStorage.getItem("applied-coupon"));
}

function couponDiscount() {
  const coupon = getCoupon();
  return coupon ? coupon.discount : 0;
}
function removeCoupon() {
  localStorage.removeItem("applied-coupon");

  // prevent auto re-apply
  localStorage.setItem("coupon-manually-removed", "true");

  showToast("Coupon removed");

  // 🔥 FORCE recalculation
  renderSummary();
  renderBottomBar();
  handleSetLocationButton();
}



function validateCouponMinAmount() {
  const coupon = getCoupon();
  if (!coupon) return;

  if (itemsTotal() < coupon.minAmount) {
    localStorage.removeItem("applied-coupon");
    showToast("Coupon removed – minimum order not met");
  }
}
function applyBestCouponIfNone() {
  if (getCoupon()) return;

  if (localStorage.getItem("coupon-manually-removed")) return;

  const total = itemsTotal();
  const best = AVAILABLE_COUPONS
    .filter(c => total >= c.minAmount)
    .sort((a, b) => b.discount - a.discount)[0];

  if (!best) return;

  localStorage.setItem("applied-coupon", JSON.stringify(best));
  showToast(`Best offer applied: ${best.code}`);
}




// ---------------- RENDER ----------------
function renderSummary() {
  document.getElementById("summary-items-total").textContent = `₹${itemsTotal()}`;
  document.getElementById("summary-taxes").textContent = `₹${taxAmount()}`;
  document.getElementById("summary-grand").textContent = `₹${grandTotal()}`;

  const coupon = getCoupon();
  const couponRow = document.getElementById("coupon-row");
  const couponLabel = document.getElementById("coupon-label");
  const discountRow = document.getElementById("summary-discount-row");
  const discountValue = document.getElementById("summary-discount-value");

  if (coupon) {
    couponRow.classList.remove("hidden");
    discountRow.classList.remove("hidden");

    couponLabel.textContent = `Coupon Applied: ${coupon.code}`;
    discountValue.textContent = `-₹${coupon.discount}`;

    requestAnimationFrame(() => {
      couponRow.classList.remove("opacity-0", "scale-95");
      couponRow.classList.add("opacity-100", "scale-100");
    });
  } else {
    couponRow.classList.add("opacity-0", "scale-95");
    discountRow.classList.add("hidden");

    setTimeout(() => couponRow.classList.add("hidden"), 300);
  }
}

function resetCouponUI() {
  const couponRow = document.getElementById("coupon-row");
  const discountRow = document.getElementById("summary-discount-row");

  if (couponRow) {
    couponRow.classList.add("hidden", "opacity-0", "scale-95");
  }

  if (discountRow) {
    discountRow.classList.add("hidden");
  }
}




// ---------------- CART ITEMS ----------------
function renderCartItems() {
  const wrap = document.getElementById("cart-items-wrapper");
  if (!wrap) return;

  wrap.innerHTML = "";

  if (Object.keys(cart).length === 0) {
    wrap.innerHTML = `
      <div class="bg-white p-6 rounded shadow text-center text-gray-500">
        Your cart is empty 🍕
      </div>`;
    return;
  }

  Object.values(cart).forEach(item => {
    const isVeg = item.veg !== false; // default veg

    wrap.innerHTML += `
      <div class="bg-white p-4 rounded-lg shadow mb-4">
        <div class="flex justify-between items-start">
          <div class="flex gap-3">
            <div class="w-3 h-3 mt-1 ${isVeg ? "bg-green-600" : "bg-red-500"}"></div>
            <div>
              <h3 class="font-semibold">${item.name}</h3>
              <p class="text-sm text-gray-500">${item.desc || ""}</p>
            </div>
          </div>

          <div class="text-right">
            <div class="flex border rounded">
              <button onclick="changeQty('${item.name}', -1)" class="px-3">−</button>
              <span class="px-3">${item.qty}</span>
              <button onclick="changeQty('${item.name}', 1)" class="px-3">+</button>
            </div>
            <div class="text-sm mt-1 font-semibold">₹${item.qty * item.price}</div>
          </div>
        </div>
      </div>`;
  });
}

// ---------------- CHANGE QTY ----------------
function changeQty(name, delta) {
  if (!cart[name]) return;

  // ⭐ ONLY when user adds item
  if (delta > 0) {
    localStorage.removeItem("coupon-manually-removed");
    applyBestCouponIfNone();
  }

  cart[name].qty += delta;

  if (cart[name].qty <= 0) {
    delete cart[name];
  }

  saveCart();
}



// ---------------- SUMMARY ----------------
// ---------------- RENDER ALL ----------------
function renderAll() {
  renderCartItems();
  renderSummary();
  renderBottomBar();
}


// ---------------- BOTTOM BAR ----------------
function renderBottomBar() {
  document.getElementById("bottom-cart-count").textContent = itemsCount();
  document.getElementById("bottom-cart-total").textContent = `₹${grandTotal()}`;
}

// ---------------- ADDRESS / PAY BUTTON ----------------
function handleSetLocationButton() {
  const btn = document.getElementById("set-location");
  if (!btn) return;

  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) {
    btn.textContent = "Login to continue";
    btn.onclick = () => window.location.href = "login.html";
    return;
  }

  const address = JSON.parse(
    localStorage.getItem(`delivery-address-${user.phone}`)
  );

  if (address) {
    btn.textContent = `Pay ₹${grandTotal()}`;
    btn.className = "bg-red-600 text-white px-4 py-2 rounded";
    btn.onclick = () => window.location.href = "payment.html";
  } else {
    btn.textContent = "Set Location & Add Address";
    btn.className = "bg-white text-red-600 px-4 py-2 rounded";
    btn.onclick = () => window.location.href = "address.html";
  }
}


// ---------------- INIT ----------------
document.addEventListener("DOMContentLoaded", () => {
  loadCart();

  resetCouponUI();          // ⭐ ADD THIS LINE
  autoRemoveCouponIfEmpty();

  renderAll();
  handleSetLocationButton();

  const backBtn = document.getElementById("goto-index");
  if (backBtn) backBtn.onclick = () => window.location.href = "index.html";
});

// ---------------- TOAST ----------------




