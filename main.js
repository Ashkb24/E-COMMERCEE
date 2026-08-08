// Foundry — shared behavior across all pages

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
  }

  // Header search: typing Enter sends you to the shop page filtered by query
  const searchForm = document.querySelector(".search-form");
  if (searchForm) {
    searchForm.addEventListener("submit", e => {
      e.preventDefault();
      const q = searchForm.querySelector("input").value.trim();
      window.location.href = "shop.html" + (q ? "?q=" + encodeURIComponent(q) : "");
    });
  }

  // Quick-add buttons on any product card grid (event delegation)
  document.addEventListener("click", e => {
    const btn = e.target.closest(".quick-add");
    if (!btn) return;
    e.preventDefault();
    addToCart(Number(btn.dataset.id), 1);
    btn.classList.add("added");
    setTimeout(() => {
      btn.classList.remove("added");
      btn.blur(); // Remove focus
    }, 900);
  });
});

function formatPrice(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

// Renders a grid of product cards into a container element
function renderProductGrid(container, products) {
  if (!products.length) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>No objects match</h3>
        <p>Try adjusting your filters or search terms.</p>
      </div>`;
    return;
  }
  container.innerHTML = products.map(p => `
    <article class="product-card">
      <a href="product.html?id=${p.id}" class="product-thumb">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <button class="quick-add" data-id="${p.id}" aria-label="Add ${p.name} to cart">+</button>
      </a>
      <div class="product-meta">
        <div>
          <p class="product-name"><a href="product.html?id=${p.id}">${p.name}</a></p>
          <p class="product-cat">${p.category} &middot; No. ${p.no}</p>
        </div>
        <p class="product-price">${formatPrice(p.price)}</p>
      </div>
    </article>
  `).join("");
}