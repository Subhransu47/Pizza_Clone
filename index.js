// ---------------- DATA ----------------
const categories = [
  { name: "Cheese Lava", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/CategoriesV1/78ac6411-a99b-415f-a047-824a579d0177_CheeseLavaPullApart1.png?ver=V0.0.1" },
  { name: "Big Big Pizza", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/CategoriesV1/2544336f-11ad-445d-b7a9-1522d0c4c689_BigBigPizza_Normal.png?ver=V0.0.1" },
  { name: "Crazy Deals", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/CategoriesV1/e396c20d-5eb1-42a3-8abf-98cac7d51d84_LoadedSaucyRange.png?ver=V0.0.1" },
  { name: "Lunch Feast", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/CategoriesV1/34bc1050-b755-4d78-bde8-b3c52280794f_LunchFeastCoke.png?ver=V0.0.1" },
  { name: "Veg Pizza", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/CategoriesV1/b0ea1c18-eb4d-4246-93b2-f2723205a0eb_VegPizza.png?ver=V0.0.1" },
    { name: "Pizza Mania", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/CategoriesV1/dd2e3ddb-3ba2-4bbd-8463-239a0e354df1_PizzaManianew.png?ver=V0.0.1" },
    { name: "Garlic Breads", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/CategoriesV1/8f40712d-0364-42bf-8edd-bdd5d177a3a2_garlicbread.jpg?ver=V0.0.1" },
    { name:"No onion No Gralic",img:"https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/CategoriesV1/b8a5f7ad-d22a-49b1-936d-f8252a559be8_noonionnogarlic.png?ver=V0.0.1"},
    { name:"Chese Brust Pizza", img:"https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/CategoriesV1/1f4457f4-6c15-433b-817a-ac400ef72835_cheeseburst.jpg?ver=V0.0.1"},
    { name:"Value Combos", img:"https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/CategoriesV1/de9b4339-d70a-4b55-b5a0-80b3790a6dbe_ValueCombosNew.png?ver=V0.0.1"},
    { name:"Chesee Volcano", img:"https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/CategoriesV1/7638be6f-fb68-47cc-b003-474daa7f3406_cheesevolcano.jpg?ver=V0.0.1"},
    { name:"Baverages",img:"https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/CategoriesV1/c5cb1709-fb96-4233-982a-7fa73d327f75_CokeBeverage.png?ver=V0.0.1"}
];

const whatsNew = [{
        title: "",
        subtitle: "",
        img: "https://api.dominos.co.in/prod-olo-api/images/dynamicOffers/Sunday_Special_offers_AC_202410201729399304_202410211729485978_202410221729573259_202411201732090902_202412261735198159_202503181742280842_202503181742280870.jpg?ver=0.0.1",
        bg: "bg-dominos-red",
    },
    {
        title: "",
        subtitle: "",
        img: "https://api.dominos.co.in/prod-olo-api/images/dynamicOffers/Dominos_Cheese-Burst-AC_202410241729754536.JPG?ver=0.0.1",
        bg: "bg-dominos-blue",
    },
    {
        title: "",
        subtitle: "",
        img: "https://api.dominos.co.in/prod-olo-api/images/dynamicOffers/Domino%2527s_cheese-volcano-revamp_AC_202409301727679855_202411081731063825.jpg?ver=0.0.1",
        bg: "bg-green-600",
    },
    {
        title: "",
        subtitle: "",
        img: "https://api.dominos.co.in/prod-olo-api/images/dynamicOffers/Chocolava_KV_App_Carousel_400x220px_202409301727679882_202410011727758996_202410011727766705_202410091728451033_202410151728996299_202410161729071005_202410241729754696_202411071730957121_202503181742281735_202503191742361186.jpg?ver=0.0.1",
        bg: "bg-green-600",
    },
    {
        title: "",
        subtitle: "",
        img: "https://api.dominos.co.in/prod-olo-api/images/dynamicOffers/cheese_rewards_corousal_202210201666257463_202503181742281667.jpg?ver=0.0.1",
        bg: "bg-green-600",
    },
    {
        title: "",
        subtitle: "",
        img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1",
        bg: "bg-green-600",
    }
];

// minimal bestsellers array (use your larger list if you want)
const bestsellers = [
  { name: "Margherita", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/05e8ba85-4444-4c19-b085-8012f1baf0b4_margherita_side.webp?ver=V0.0.1", desc: "Classic delight with 100% real mozzarella cheese.", price: 109, veg: true },
  { name: "Farmhouse", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/a52b70f2-01cb-42b8-ae4f-566df999115c_farmhouse_side.webp?ver=V0.0.1", desc: "Onion, capsicum, tomato & grilled mushroom.", price: 265, veg: true },
  { name: "Peppy Paneer", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/ff2e39b8-87cc-4f3f-a2f5-06198a85f3df_peppy_paneer_side.webp?ver=V0.0.1", desc: "Juicy paneer with capsicum & spicy paprika.", price: 275, veg: true },
  { name: "Veggie Paradise", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/a542d031-5fc8-4902-bbb3-25eebd3ace7e_veggie_paradise_side.webp?ver=V0.0.1", desc: "Juicy paneer with capsicum & spicy paprika.", price: 275, veg: true },
  { name: "Indi Panner Side", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/8abd61ff-024b-45fe-a221-6b72d601cb49_indi_paneer_side_full.webp?ver=V0.0.1", desc: "Juicy paneer with capsicum & spicy paprika.", price: 275, veg: true },
  { name: "Golden Corn", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/8abd61ff-024b-45fe-a221-6b72d601cb49_indi_paneer_side_full.webp?ver=V0.0.1", desc: "Juicy paneer with capsicum & spicy paprika.", price: 275, veg: true },
  { name: "onion", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/e56f74ff-ae78-453d-bf34-3dbba00c8e6a_PM_onion_side.webp?ver=V0.0.1", desc: "Juicy paneer with capsicum & spicy paprika.", price: 275, veg: true },
  { name: "Garlic Breadstick", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/a718c4d8-de90-476b-b9fc-7e6b42fc6ffe_plain_GB_side.webp?ver=V0.0.1", desc: "Juicy paneer with capsicum & spicy paprika.", price: 275, veg: true },
  { name: "Veg Parcel", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/a1b4e8c0-3cb5-44f2-b6e3-68ad58ce6ff2_zingy_parcel_v_side.webp?ver=V0.0.1", desc: "Juicy paneer with capsicum & spicy paprika.", price: 275, veg: true },
  { name: "Panner and capsicum with Videshi", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/8dc29663-b661-4ad9-8c50-b5bba12f57c3_PMCapsicumPaneerHome.jpg?ver=V0.0.1", desc: "Juicy paneer with capsicum & spicy paprika.", price: 275, veg: true }

];

const propularvegdeligts = [
  { name: "Margherita", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/05e8ba85-4444-4c19-b085-8012f1baf0b4_margherita_side.webp?ver=V0.0.1", desc: "Classic delight with 100% real mozzarella cheese.", price: 109, veg: true },
  { name: "Farmhouse", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/a52b70f2-01cb-42b8-ae4f-566df999115c_farmhouse_side.webp?ver=V0.0.1", desc: "Onion, capsicum, tomato & grilled mushroom.", price: 265, veg: true },
  { name: "Peppy Paneer", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/ff2e39b8-87cc-4f3f-a2f5-06198a85f3df_peppy_paneer_side.webp?ver=V0.0.1", desc: "Juicy paneer with capsicum & spicy paprika.", price: 275, veg: true },
  { name: "Veggie Paradise", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/a542d031-5fc8-4902-bbb3-25eebd3ace7e_veggie_paradise_side.webp?ver=V0.0.1", desc: "Juicy paneer with capsicum & spicy paprika.", price: 275, veg: true },
  { name: "Indi Panner Side", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/8abd61ff-024b-45fe-a221-6b72d601cb49_indi_paneer_side_full.webp?ver=V0.0.1", desc: "Juicy paneer with capsicum & spicy paprika.", price: 275, veg: true },
  { name: "Golden Corn", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/8abd61ff-024b-45fe-a221-6b72d601cb49_indi_paneer_side_full.webp?ver=V0.0.1", desc: "Juicy paneer with capsicum & spicy paprika.", price: 275, veg: true },
  { name: "onion", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/e56f74ff-ae78-453d-bf34-3dbba00c8e6a_PM_onion_side.webp?ver=V0.0.1", desc: "Juicy paneer with capsicum & spicy paprika.", price: 275, veg: true },
  { name: "Garlic Breadstick", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/a718c4d8-de90-476b-b9fc-7e6b42fc6ffe_plain_GB_side.webp?ver=V0.0.1", desc: "Juicy paneer with capsicum & spicy paprika.", price: 275, veg: true },
  { name: "Veg Parcel", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/a1b4e8c0-3cb5-44f2-b6e3-68ad58ce6ff2_zingy_parcel_v_side.webp?ver=V0.0.1", desc: "Juicy paneer with capsicum & spicy paprika.", price: 275, veg: true },
  { name: "Panner and capsicum with Videshi", img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/8dc29663-b661-4ad9-8c50-b5bba12f57c3_PMCapsicumPaneerHome.jpg?ver=V0.0.1", desc: "Juicy paneer with capsicum & spicy paprika.", price: 275, veg: true }

];
const garlicBreadDips = [
  {
    name: "Garlic Breadsticks",
    price: 99,
    desc: "Freshly baked, buttery garlic sticks.",
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/a718c4d8-de90-476b-b9fc-7e6b42fc6ffe_plain_GB_side.webp?ver=V0.0.1",
    tag: "BESTSELLER"
  },
  {
    name: "Stuffed Garlic Bread",
    price: 149,
    desc: "Filled with cheese, corn & jalapenos.",
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/8414923f-7e8e-4552-aec4-697d54b63042_Classic_GB_side.webp?ver=V0.0.1",
    tag: "BESTSELLER"
  },
  {
    name: "Cheesy Dip",
    price: 25,
    desc: "Creamy, rich cheese dip.",
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/e0e283ef-ddee-4e35-9ba0-8e3bfd88d073_Cheesy_Dip.webp?ver=V0.0.1",
    tag: "BESTSELLER"
  },
  {
    name: "Veg Parcel",
    price: 25,
    desc: "Creamy, rich cheese dip.",
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/a1b4e8c0-3cb5-44f2-b6e3-68ad58ce6ff2_zingy_parcel_v_side.webp?ver=V0.0.1",
    tag: "BESTSELLER"
  },
  {
    name: "Veg Taco",
    price: 25,
    desc: "Creamy, rich cheese dip.",
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/936e255f-57b3-493b-b754-964045a6024a_veg_taco_side.webp?ver=V0.0.1",
    tag: "BESTSELLER"
  },
  {
    name: "chicken Parcel",
    price: 25,
    desc: "Creamy, rich cheese dip.",
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/c6eb34a5-6f93-4b1b-8b3d-e685a1316031_zingy_parcel_nv_side.webp?ver=V0.0.1",
    tag: "BESTSELLER"
  },
  {
    name: "paneer Dip",
    price: 25,
    desc: "Creamy, rich cheese dip.",
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/2a91f81d-4a24-4387-95fe-0a173ae450e3_paneer_GB_side.webp?ver=V0.0.1",
    tag: "BESTSELLER"
  },
  {
    name: "Taco Maxicana Non veg",
    price: 25,
    desc: "Creamy, rich cheese dip.",
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/3bc1a744-6c87-4a1e-9705-d9c4f32bbb98_nv_taco_side.webp?ver=V0.0.1",
    tag: "BESTSELLER"
  },
  {
    name: "Single Taco",
    price: 25,
    desc: "Creamy, rich cheese dip.",
    img: "https://cdn.jflimages.co.in/nextgen-catalog/media/prod/Dominos/WebHomeProductV1/5a5f05a4-a536-4024-82dd-cd1b729d15f4_single_taco_side.webp?ver=V0.0.1",
    tag: "BESTSELLER"
  }
];


// ---------------- CART STORAGE ----------------
const CART_KEY = 'dominos-cart';
let cart = {}; // { name: { name, img, price, qty, desc } }

function loadCart() {
  const raw = localStorage.getItem(CART_KEY);
  cart = raw ? JSON.parse(raw) : {};
}
function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCartCount();
}

// compute total qty
function totalCartQty() {
  return Object.values(cart).reduce((s, it) => s + (it.qty||0), 0);
}

// update fixed cart button
function renderCartCount() {
  const el = document.getElementById('cart-count');
  if (!el) return;
  const qty = totalCartQty();
  el.textContent = qty;
  el.style.display = qty ? 'inline-block' : 'none';
}

// add product to cart (from listing)
function addToCart(product) {
  const key = product.name;
  if (!cart[key]) {
    cart[key] = { name: product.name, img: product.img||'', price: product.price||0, desc: product.desc||'', qty: 0 };
  }
  cart[key].qty = (cart[key].qty || 0) + 1;
  saveCart();
  // show small visual feedback on screen (toast)
  showToast(`${product.name} added`);
}

// change quantity delta (can be negative)
function changeQty(productName, delta) {
  if (!cart[productName] && delta > 0) return; // nothing to change
  cart[productName].qty = (cart[productName].qty || 0) + delta;
  if (cart[productName].qty <= 0) delete cart[productName];
  saveCart();
}

// small transient toast near bottom
function showToast(text) {
  const existing = document.getElementById('global-toast');
  if (existing) existing.remove();
  const t = document.createElement('div');
  t.id = 'global-toast';
  t.className = 'fixed left-1/2 -translate-x-1/2 bottom-24 bg-black/80 text-white px-4 py-2 rounded';
  t.textContent = text;
  document.body.appendChild(t);
  setTimeout(()=> t.classList.add('opacity-0'), 800);
  setTimeout(()=> t.remove(), 1200);
}

// ---------------- RENDER HELPERS ----------------
function render(containerId, html) {
  document.getElementById(containerId).insertAdjacentHTML('beforeend', html);
}

// categories
function renderCategories() {
  const container = document.getElementById("category-container");
  container.innerHTML = "";

  categories.forEach(cat => {
    container.innerHTML += `
      <div
        class="inline-block text-center w-24 cursor-pointer"
        onclick="handleCategoryClick('${cat.name}')"
      >
        <div class="w-20 h-20 rounded-full mx-auto overflow-hidden bg-gray-100">
          <img src="${cat.img}"
               alt="${cat.name}"
               class="w-full h-full object-cover">
        </div>
        <p class="mt-2 text-sm font-medium">${cat.name}</p>
      </div>
    `;
  });
}
function handleCategoryClick(category) {
  if (category === "Cheese Lava") {
    window.location.href = "chesee.html";
  }
  else if (category === "Veg Pizza") {
    window.location.href = "chesee.html";
  }
  else if (category === "Garlic Breads") {
    window.location.href = "chesee.html";
  }
  else if (category === "Big Big Pizza") {
    window.location.href = "chesee.html";
  }
  else if (category === "Crazy Deals") {
    window.location.href = "chesee.html";
  }
  else if (category === "Lunch Feast") {
    window.location.href = "chesee.html";
  }
  else if (category === "Pizza Mania") {
    window.location.href = "chesee.html";
  }
  else if (category === "No onion No Gralic") {
    window.location.href = "chesee.html";
  }
  else if (category === "Chese Brust Pizza") {
    window.location.href = "chesee.html";
  }
  else if (category === "Value Combos") {
    window.location.href = "chesee.html";
  }
  else if (category === "Chesee Volcano") {
    window.location.href = "chesee.html";
  }
  else if (category === "Baverages") {
    window.location.href = "bavegers.html";
  }
  else {
    alert(category + " page coming soon 🚀");
  }
}


// what's new
function renderWhatsNew() {
  whatsNew.forEach(item => {
    render('whatsnew-container', `
      <div class="flex-shrink-0 w-80 h-36 rounded-xl overflow-hidden shadow-lg relative">
        <img src="${item.img}" class="w-full h-full object-cover" alt="${item.title}" />
        <div class="absolute inset-0 p-4 flex flex-col justify-end text-white">
          <span class="text-xl font-black">${item.title}</span>
          <span class="text-sm">${item.subtitle}</span>
        </div>
      </div>`);
  });
}

// Bestseller rendering (exact design)
function renderBestsellers() {
  const box = document.getElementById("bestseller-container");
  box.innerHTML = "";
  bestsellers.forEach((item, idx) => {
    box.innerHTML += `
      <div class="relative min-w-[260px] max-w-[260px] aspect-[260/350] snap-center rounded-xl overflow-hidden shadow-xl bg-white">
        <img src="${item.img}" class="absolute inset-0 w-full h-full object-cover" alt="${item.name}">
        <div class="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent"></div>

        <div class="absolute top-3 right-3">
          <div class="bg-yellow-400 text-black font-bold px-3 py-1 rounded-md shadow">TOP 10</div>
        </div>

        <div class="absolute bottom-0 left-0 right-0 p-4 text-white">
          <div class="flex justify-between items-start">
            <div>
              <h3 class="text-lg font-bold">${item.name}</h3>
              <p class="text-xs text-gray-200">${item.desc}</p>
            </div>
            <button data-customize="${idx}" class="bg-white text-gray-900 px-3 py-1 rounded-full text-xs font-semibold">Customise</button>
          </div>

          <div class="mt-3 p-3 rounded flex items-center justify-between">
            <div class="text-lg font-bold">₹${item.price}</div>
            <button data-add="${idx}" class="bg-red-600 text-white px-4 py-1 rounded-md font-semibold">Add +</button>
          </div>
        </div>
      </div>
    `;
  });

  // listeners
  box.querySelectorAll('[data-add]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = Number(e.currentTarget.getAttribute('data-add'));
      addToCart(bestsellers[idx]);
    });
  });

  box.querySelectorAll('[data-customize]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = Number(e.currentTarget.getAttribute('data-customize'));
      openCustomise(bestsellers[idx]);

    });
  });
}

// Chicken cards using exact same design
function renderPopularVegDelights() {
  const box = document.getElementById("popularveg-container");
  box.innerHTML = "";

  propularvegdeligts.forEach((item, idx) => {
    box.innerHTML += `
       <div class="relative min-w-[260px] max-w-[260px] aspect-[260/350] snap-center rounded-xl overflow-hidden shadow-xl bg-white">
        <img src="${item.img}" class="absolute inset-0 w-full h-full object-cover" alt="${item.name}">
        <div class="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent"></div>

        <div class="absolute top-3 right-3">
          <div class="bg-yellow-400 text-black font-bold px-3 py-1 rounded-md shadow">TOP 10</div>
        </div>

        <div class="absolute bottom-0 left-0 right-0 p-4 text-white">
          <div class="flex justify-between items-start">
            <div>
              <h3 class="text-lg font-bold">${item.name}</h3>
              <p class="text-xs text-gray-200">${item.desc}</p>
            </div>
            <button data-customize="${idx}" class="bg-white text-gray-900 px-3 py-1 rounded-full text-xs font-semibold">Customise</button>
          </div>

          <div class="mt-3 p-3 rounded flex items-center justify-between">
            <div class="text-lg font-bold">₹${item.price}</div>
            <button data-add="${idx}" class="bg-red-600 text-white px-4 py-1 rounded-md font-semibold">Add +</button>
          </div>
        </div>
      </div>
    `;
  });
  box.querySelectorAll("[data-add]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const idx = Number(e.target.getAttribute("data-add"));
      addToCart(propularvegdeligts[idx]);
      renderCartCount();
    });
  });

  // ⭐ Customise (Same as Add for now)
  box.querySelectorAll("[data-customize]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const idx = Number(e.target.getAttribute("data-customize"));
      openCustomise(propularvegdeligts[idx]);
      renderCartCount();
    });
  });

}
function renderGarlicBreadDips() {
  const box = document.getElementById("garlicbread-container");
  box.innerHTML = "";

  garlicBreadDips.forEach((item, idx) => {
    box.innerHTML += `
      <div class="relative min-w-[260px] max-w-[260px] aspect-[260/350] snap-center rounded-xl overflow-hidden shadow-xl bg-white">

        <img src="${item.img}" class="absolute inset-0 w-full h-full object-cover" alt="${item.name}">
        <div class="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent"></div>

        <div class="absolute top-3 right-3">
  <div class="bg-[#e5e5e5] text-[#333] text-[10px] font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
    ${item.tag}
  </div>
</div>


        <div class="absolute bottom-0 left-0 right-0 p-4 text-white">
          <div class="flex justify-between items-start">
            <div>
              <h3 class="text-lg font-bold">${item.name}</h3>
              <p class="text-xs text-gray-200">${item.desc}</p>
            </div>
            

            <button data-gb-custom="${idx}"
              class="bg-white text-gray-900 px-3 py-1 rounded-full text-xs font-semibold">
              Customise
            </button>
          </div>

          <div class="mt-3 p-3 rounded flex items-center justify-between bg-black/20 backdrop-blur-md">
            <div class="text-lg font-bold">₹${item.price}</div>
            <button data-gb-add="${idx}" 
              class="bg-red-600 text-white px-4 py-1 rounded-md font-semibold">
              Add +
            </button>
          </div>
        </div>

      </div>
    `;
  });

  //  Add to Cart Listener
  box.querySelectorAll("[data-gb-add]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const index = Number(e.target.getAttribute("data-gb-add"));
      addToCart(garlicBreadDips[index]);
      renderCartCount();
    });
  });

  //  Customise Listener (same as add for now)
  box.querySelectorAll("[data-gb-custom]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const index = Number(e.target.getAttribute("data-gb-custom"));
      openCustomise(garlicBreadDips[index]);
      renderCartCount();
    });
  });
}





// init

// ---------------- PROFILE BUTTON ----------------
// OPEN SIDEBAR
document.getElementById("profile-btn").addEventListener("click", () => {
  document.getElementById("sidebar-menu").classList.remove("-translate-x-full");
  document.getElementById("menu-overlay").classList.remove("hidden");
  updateSidebarUI();
});

// CLOSE when clicked outside
document.getElementById("menu-overlay").addEventListener("click", () => {
  document.getElementById("sidebar-menu").classList.add("-translate-x-full");
  document.getElementById("menu-overlay").classList.add("hidden");
});


// UPDATE UI BASED ON LOGIN
function updateSidebarUI() {
  const user = JSON.parse(localStorage.getItem("user"));
  const logged = JSON.parse(localStorage.getItem("loggedIn"));

  const nameEl = document.getElementById("sidebar-user-name");
  const loginBtn = document.getElementById("sidebar-login-btn");
  const logoutBtn = document.getElementById("sidebar-logout-btn");
  const iconEl = document.getElementById("sidebar-user-icon");

  if (user && logged) {
    nameEl.textContent = user.name;
    iconEl.textContent = user.name[0].toUpperCase();

    loginBtn.classList.add("hidden");
    logoutBtn.classList.remove("hidden");
  } else {
    nameEl.textContent = "Login for";
    iconEl.textContent = "👤";

    loginBtn.classList.remove("hidden");
    logoutBtn.classList.add("hidden");
  }
}



// LOGIN BUTTON → go to account page
document.getElementById("sidebar-login-btn").addEventListener("click", () => {
  window.location.href = "login.html";
});


document.getElementById("sidebar-logout-btn").addEventListener("click", () => {
  localStorage.removeItem("loggedIn");
  alert("Logged out!");
  window.location.href = "index.html";
});
// ---------------- ORDER HISTORY ----------------
const orderHistoryBtn = document.getElementById("order-history-btn");

if (orderHistoryBtn) {
  orderHistoryBtn.addEventListener("click", () => {
    const loggedIn = JSON.parse(localStorage.getItem("loggedIn"));

    if (!loggedIn) {
      alert("Please login to view order history");
      window.location.href = "login.html";
      return;
    }

    window.location.href = "order.html";
  });
}

// ================= CUSTOMISE MODAL LOGIC =================
let selectedProduct = null;
let basePrice = 0;
let sizeExtra = 0;
let crustExtra = 0;

function openCustomise(product) {
  selectedProduct = product;
  basePrice = product.price;
  sizeExtra = 0;
  crustExtra = 0;

  document.getElementById("modal-img").src = product.img;
  document.getElementById("modal-name").textContent = product.name;
  document.getElementById("modal-desc").textContent = product.desc || "";

  document.getElementById("price-regular").textContent = basePrice;
  document.getElementById("price-medium").textContent = basePrice + 200;
  document.getElementById("price-large").textContent = basePrice + 440;

  updateFinalPrice();

  const modal = document.getElementById("customiseModal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeCustomise() {
  document.getElementById("customiseModal").classList.add("hidden");
}

function setSize(extra) {
  sizeExtra = extra;
  updateFinalPrice();
}

function setCrust(extra) {
  crustExtra = extra;
  updateFinalPrice();
}

function updateFinalPrice() {
  const total = basePrice + sizeExtra + crustExtra;
  document.getElementById("final-price").textContent = total;
}

function addCustomisedToCart() {
  const total = basePrice + sizeExtra + crustExtra;

  if (!cart[selectedProduct.name]) {
    cart[selectedProduct.name] = {
      ...selectedProduct,
      price: total,
      qty: 0
    };
  }

  cart[selectedProduct.name].qty += 1;
  saveCart();
  closeCustomise();
  showToast("Added to cart 🛒");
}

function init() {
  loadCart();
  renderCategories();
  renderWhatsNew();
  renderBestsellers();
  renderPopularVegDelights();
  renderGarlicBreadDips();
  renderCartCount();


  document.addEventListener("DOMContentLoaded", () => {
  const cartBtn = document.getElementById("open-cart-btn");

  if (cartBtn) {
    cartBtn.addEventListener("click", () => {
      window.location.href = "cart.html";
    });
  }
});

}

init();