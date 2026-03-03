// ==========================
// PERSONALIZACIÓN RÁPIDA
// 1) CAMBIA_AQUI_NOMBRE_TIENDA -> pon tu marca real.
// 2) CAMBIAR_URL_IMAGEN_* -> sustituye estas URLs por tus fotos definitivas.
// ==========================
const STORE_NAME = "CAMBIA_AQUI_NOMBRE_TIENDA";

const PRODUCTS = [
  {
    id: "p1",
    name: "Camiseta Basic Fit Blanca",
    category: "camisetas",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80", // CAMBIAR_URL_IMAGEN_PRODUCTO_1
    desc: "Algodón premium 100%. Corte regular.",
    featured: true,
  },
  {
    id: "p2",
    name: "Sudadera Hoodie Negra",
    category: "sudaderas",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80", // CAMBIAR_URL_IMAGEN_PRODUCTO_2
    desc: "Interior perchado. Comodidad total.",
    featured: true,
  },
  {
    id: "p3",
    name: "Chaqueta Denim Azul",
    category: "chaquetas",
    price: 54.99,
    image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=900&q=80", // CAMBIAR_URL_IMAGEN_PRODUCTO_3
    desc: "Estilo urbano para entretiempo.",
    featured: true,
  },
  {
    id: "p4",
    name: "Pantalón Cargo Verde",
    category: "pantalones",
    price: 44.99,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80", // CAMBIAR_URL_IMAGEN_PRODUCTO_4
    desc: "Bolsillos laterales y corte moderno.",
    featured: false,
  },
  {
    id: "p5",
    name: "Camiseta Oversize Gris",
    category: "camisetas",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1583744946564-b52d01a7b321?auto=format&fit=crop&w=900&q=80", // CAMBIAR_URL_IMAGEN_PRODUCTO_5
    desc: "Look relajado y tejido transpirable.",
    featured: false,
  },
  {
    id: "p6",
    name: "Sudadera Zip Arena",
    category: "sudaderas",
    price: 42.99,
    image: "https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?auto=format&fit=crop&w=900&q=80", // CAMBIAR_URL_IMAGEN_PRODUCTO_6
    desc: "Cremallera frontal y ajuste cómodo.",
    featured: false,
  },
];

const state = {
  cart: JSON.parse(localStorage.getItem("cart")) || [],
};

function formatPrice(value) {
  return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(value);
}

function applyBrand() {
  document.title = document.title.replace("Tienda Online", STORE_NAME);
  document.querySelectorAll("#brandName, #footerStoreName").forEach((el) => {
    el.textContent = STORE_NAME;
  });
}

function renderProducts(targetId, list) {
  const container = document.getElementById(targetId);
  if (!container) return;
  container.innerHTML = list
    .map(
      (p) => `
      <article class="product-card">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        <div class="product-card__body">
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <div class="product-card__row">
            <strong>${formatPrice(p.price)}</strong>
            <button class="btn btn--ghost" data-add="${p.id}">Añadir</button>
          </div>
        </div>
      </article>
    `,
    )
    .join("");
}

function addToCart(productId) {
  const found = PRODUCTS.find((p) => p.id === productId);
  if (!found) return;
  const existing = state.cart.find((p) => p.id === productId);
  if (existing) existing.qty += 1;
  else state.cart.push({ ...found, qty: 1 });
  persistCart();
  renderCart();
}

function persistCart() {
  localStorage.setItem("cart", JSON.stringify(state.cart));
}

function renderCart() {
  const listEl = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  const countEl = document.getElementById("cartCount");
  if (!listEl || !totalEl || !countEl) return;

  countEl.textContent = state.cart.reduce((acc, p) => acc + p.qty, 0);

  listEl.innerHTML = state.cart
    .map(
      (item) => `
      <li>
        <span>${item.name} × ${item.qty}</span>
        <strong>${formatPrice(item.price * item.qty)}</strong>
      </li>
    `,
    )
    .join("");

  const total = state.cart.reduce((acc, p) => acc + p.price * p.qty, 0);
  totalEl.textContent = `Total: ${formatPrice(total)}`;
}

function setupCartDrawer() {
  const drawer = document.getElementById("cartDrawer");
  const openBtn = document.getElementById("openCartBtn");
  const closeBtn = document.getElementById("closeCartBtn");
  if (!drawer || !openBtn || !closeBtn) return;

  openBtn.addEventListener("click", () => {
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  });

  closeBtn.addEventListener("click", () => {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  });
}

function setupProductActions() {
  document.body.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const productId = target.dataset.add;
    if (productId) addToCart(productId);
  });
}

function setupProductsPageFilters() {
  const filterSelect = document.getElementById("categoryFilter");
  const productsContainer = document.getElementById("allProducts");
  if (!filterSelect || !productsContainer) return;

  const params = new URLSearchParams(window.location.search);
  const urlCategory = params.get("categoria");
  if (urlCategory && [...filterSelect.options].some((opt) => opt.value === urlCategory)) {
    filterSelect.value = urlCategory;
  }

  const doRender = () => {
    const category = filterSelect.value;
    const list = category === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);
    renderProducts("allProducts", list);
  };

  filterSelect.addEventListener("change", doRender);
  doRender();
}

function setupContactForm() {
  const form = document.getElementById("contactForm");
  const msg = document.getElementById("formMessage");
  if (!form || !msg) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!(form instanceof HTMLFormElement)) return;
    if (!form.checkValidity()) {
      msg.textContent = "Revisa los campos marcados antes de enviar.";
      msg.style.color = "#b91c1c";
      form.reportValidity();
      return;
    }
    msg.textContent = "Mensaje enviado correctamente. Te responderemos en menos de 24h.";
    msg.style.color = "#047857";
    form.reset();
  });
}

function setDynamicYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

function renderFeaturedOnHome() {
  if (!document.getElementById("featuredProducts")) return;
  renderProducts(
    "featuredProducts",
    PRODUCTS.filter((p) => p.featured),
  );
}

function setHeroImageHint() {
  const heroImage = document.getElementById("heroImage");
  if (!heroImage) return;
  heroImage.setAttribute("data-note", "CAMBIAR_URL_IMAGEN_HERO_EN_index.html");
}

function init() {
  applyBrand();
  setDynamicYear();
  setupCartDrawer();
  setupProductActions();
  renderFeaturedOnHome();
  setupProductsPageFilters();
  setupContactForm();
  setHeroImageHint();
  renderCart();
}

init();
