// ================= DATA =================
const pizzas = [
  {
    name: "coca cola (475ml)",
    price: 60,
    veg: true,
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/c75f77f0-987b-45df-b976-12be349df9dc_CokeHomeProductV1.jpg?ver=V0.0.1",
    desc: "Chilled & refreshing"
  },
  {
    name: "Coca cola Zero Sugar (330ml)",
    price: 60,
    veg: true,
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/28fe8f9d-0d4a-4549-aaee-7901431880d6_CokeZeroHomeProductV1.jpg?ver=V0.0.1",
    desc: "Orange flavoured drink"
  },
  {
    name: "Sprite (475ml)",
    price: 60,
    veg: true,
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/e7db5ad9-7908-4ddf-93b2-0ab45576311d_SpriteHomeProductV1.jpg?ver=V0.0.1",
    desc: "Clear lemon refreshment"
  },
  {
    name: "Water Bottle",
    price: 20,
    veg: true,
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/5d80611c-3b32-4f47-8c48-8a2965c47961_ClearWaterHomeProductV1.jpg?ver=V0.0.1",
    desc: "Mineral drinking water"
  }
];

const CART_KEY = "dominos-cart";
let cart = JSON.parse(localStorage.getItem(CART_KEY)) || {};

function addToCart(product) {
  if (!product || !product.name) return;

  if (!cart[product.name]) {
    cart[product.name] = {
      name: product.name,
      price: product.price,
      img: product.img,
      desc: product.desc || "",
      veg: product.veg !== false,
      qty: 0
    };
  }

  cart[product.name].qty += 1;
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const el = document.getElementById("cart-count");
  if (!el) return;

  const total = Object.values(cart).reduce((s, i) => s + i.qty, 0);
  el.textContent = total;
  el.style.display = total > 0 ? "inline-block" : "none";
}

// ================= FILTER =================
let activeFilter = "all";
function applyFilter(type) {
  activeFilter = type;
  renderPizzas();
}

// ================= RENDER =================
function renderPizzas() {
  const grid = document.getElementById("baveger-grid");
  if (!grid) return;

  grid.innerHTML = "";

  pizzas
    .filter(p => {
      if (activeFilter === "veg") return p.veg;
      if (activeFilter === "nonveg") return !p.veg;
      return true;
    })
    .forEach((p) => {
      grid.insertAdjacentHTML("beforeend", `
        <div class="bg-white rounded-xl overflow-hidden shadow">
          <div class="relative h-[230px] md:h-[260px]">
            <img src="${p.img}" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent"></div>

            <div class="absolute left-3 bottom-14 text-white pr-12">
              <div class="flex items-center gap-2">
                <div class="w-3 h-3 ${p.veg ? "bg-green-600" : "bg-red-600"} border border-white"></div>
                <h3 class="font-semibold">${p.name}</h3>
              </div>
              <p class="text-xs text-gray-200 mt-1">${p.desc}</p>
            </div>
          </div>

          <div class="bg-black text-white px-4 py-3 flex justify-between items-center">
            <div>
              <div class="text-lg font-bold">₹${p.price}</div>
              <div class="text-xs text-gray-300">Regular | New Hand Tossed</div>
            </div>
            <button class="bg-red-600 px-5 py-2 rounded-md font-semibold"
              onclick='addToCart(${JSON.stringify(p)})'>
              Add +
            </button>
          </div>
        </div>
      `);
    });
}

// ================= INIT =================
document.addEventListener("DOMContentLoaded", () => {
  renderPizzas();
  updateCartCount();

  const cartBtn = document.getElementById("open-cart-btn");
  if (cartBtn) {
    cartBtn.onclick = () => window.location.href = "cart.html";
  }
});