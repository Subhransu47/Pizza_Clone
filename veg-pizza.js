const pizzas = [
  {
    name: "Cheese volcano pepy paneer",
    price: 109,
    veg: true,
    desc: "Classic delight with 100% real mozzarella cheese.",
    category: "Cheese Volcano",
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/00ae34b9-dbf6-4788-bb79-b42513d5b474_volcanoHomePeppyPaneer.jpg?ver=V0.0.1"
  },
  {
    name: "Cheese Volcano Farmhouse",
    price: 265,
    veg: true,
    desc: "Onion, capsicum, tomato & grilled mushroom.",
    category: "Cheese Volcano",
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/a52b70f2-01cb-42b8-ae4f-566df999115c_farmhouse_side.webp"
  },
  {
    name: "Chesse volcano chicken Delight",
    price: 329,
    veg: false,
    desc: "Loaded with double pepper barbecue chicken.",
    category: "Cheese Volcano",
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/8c1680fd-73fe-4b3e-a69b-60f44ae00369_FullSizeCheeseVolcanoChickenDelight.jpg?ver=V0.0.1"
  },
  {
    name: "Chicken BBQ Delight",
    price: 329,
    veg: false,
    desc: "Loaded with double pepper barbecue chicken.",
    category: "Non-Veg Pizza",
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/dbebea5e-4c08-4de4-9f80-5aaa4f75cae4_FullSizeCheeseVolcanoBBQChicken.jpg?ver=V0.0.1"
  },
  {
    name: "Chicken Dominator",
    price: 329,
    veg: false,
    desc: "Loaded with double pepper barbecue chicken.",
    category: "Non-Veg Pizza",
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/HomeProductV1/a124eca5-86d1-49c3-87c3-8b5820f4f306_chickendominatorsidejpgFull2x2702.jpg?ver=V0.0.1"
  },
  {
    name: "peppy paneer",
    price: 329,
    veg: true,
    desc: "Loaded with double pepper barbecue chicken.",
    category: "Non-Veg Pizza",
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/ff2e39b8-87cc-4f3f-a2f5-06198a85f3df_peppy_paneer_side.webp?ver=V0.0.1"
  },
  {
    name: "Veg Extravaganza",
    price: 329,
    veg: true,
    desc: "Loaded with double pepper barbecue chicken.",
    category: "Non-Veg Pizza",
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/d7530589-1336-442b-aa6e-598680086abb_extravaganza_side_full.webp?ver=V0.0.1"
  },
  {
    name: "Veggie Paradise",
    price: 329,
    veg: true,
    desc: "Loaded with double pepper barbecue chicken.",
    category: "Non-Veg Pizza",
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/a542d031-5fc8-4902-bbb3-25eebd3ace7e_veggie_paradise_side.webp?ver=V0.0.1"
  },
  {
    name: "Mexican Green Wave",
    price: 329,
    veg: true,
    desc: "Loaded with double pepper barbecue chicken.",
    category: "Non-Veg Pizza",
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/181bf2e3-2b1f-46e3-8c51-e3c7065f84a7_mexican_green_wave.webp?ver=V0.0.1"
  },
  {
    name: "Fresh Veggie",
    price: 329,
    veg: true,
    desc: "Loaded with double pepper barbecue chicken.",
    category: "Non-Veg Pizza",
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/3214a063-a445-4edf-969f-33ae57a34ade_fresh_veggie_side.webp?ver=V0.0.1"
  },
  {
    name: "Chicken Sausage",
    price: 329,
    veg: false,
    desc: "Loaded with double pepper barbecue chicken.",
    category: "Non-Veg Pizza",
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/f79c03fe-44e4-479c-88db-5c26a4ede258_chicken_sausage_side.webp?ver=V0.0.1"
  },
  {
    name: "Chicken Pepperoni",
    price: 329,
    veg: false,
    desc: "Loaded with double pepper barbecue chicken.",
    category: "Non-Veg Pizza",
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/933564ca-a486-43a0-aef7-79dfb90f6690_pepperoni_side.webp?ver=V0.0.1"
  },
  {
    name: "Fiery corn Jalapeno Garlic Bread",
    price: 159,
    veg: true,
    desc: "Freshly Baked Garlic Breadsticks",
    category: "Garlic Breads",
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/bbdf833c-2e2f-468f-aa30-e843a142dba1_FullsizeGarlicBreadwithPepperoniMakhani.jpg?ver=V0.0.1"
  },{
    name: "Garlic Breadsticks",
    price: 159,
    veg: true,
    desc: "Freshly Baked Garlic Breadsticks with Cheese",
    category: "Garlic Breads",
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/64800a6e-b68b-46be-9e99-8d7ae9cba826_Chk_pepp_GB_side.webp?ver=V0.0.1"
  },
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
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  grid.innerHTML = "";

  pizzas
    .filter(p => {
  if (activeFilter === "veg" && !p.veg) return false;
  if (activeFilter === "nonveg" && p.veg) return false;

  if (searchText && !p.name.toLowerCase().includes(searchText)) {
    return false;
  }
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
let searchText = "";

document.getElementById("search-toggle").onclick = () => {
  document.getElementById("search-box").classList.toggle("hidden");
  document.getElementById("search-input").focus();
};

document.getElementById("search-input").addEventListener("input", (e) => {
  searchText = e.target.value.toLowerCase();
  renderPizzas();
});

document.querySelectorAll(".category-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    activeCategory = tab.dataset.category;

    // active UI
    document.querySelectorAll(".category-tab").forEach(t =>
      t.classList.remove("text-red-600","border-b-2","border-red-600")
    );
    tab.classList.add("text-red-600","border-b-2","border-red-600");

    renderPizzas();
  });
});



// ================= INIT =================
document.addEventListener("DOMContentLoaded", () => {
  renderPizzas();
  updateCartCount();

  const cartBtn = document.getElementById("open-cart-btn");
  if (cartBtn) {
    cartBtn.onclick = () => window.location.href = "cart.html";
  }
});