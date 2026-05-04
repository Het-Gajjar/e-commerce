/**
 * Reusable DOM helpers, formatting, and product card markup.
 */

/** @param {string} s */
function escapeHtml(s) {
  const div = document.createElement("div");
  div.textContent = s;
  return div.innerHTML;
}

/**
 * Product img — uses helpers for src/alt; onerror swaps to placeholder.com per spec.
 * @param {object} product
 * @param {string} [extraAttrs]
 */
function productImageTag(product, extraAttrs = "") {
  const src = getProductImageSrc(product);
  const alt = getProductTitle(product);
  const fb = CONFIG.IMAGE_FALLBACK;
  return `<img class="product-image" src="${src}" alt="${escapeHtml(alt)}" decoding="async" onerror="this.onerror=null;this.src='${fb}';" ${extraAttrs} />`;
}

/**
 * Star rating row (accessible text + visual stars).
 * @param {number} rating 0–5
 */
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  const chars = "★".repeat(full) + (half ? "½" : "") + "☆".repeat(empty);
  return `<span class="stars" aria-label="${rating} out of 5 stars">${chars}</span>`;
}

/** @param {number} price */
function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

/**
 * Product card for grids.
 * @param {typeof PRODUCTS[0]} product
 */
function renderProductCard(product) {
  const id = product && typeof product.id === "number" ? product.id : 0;
  const title = getProductTitle(product);
  return `
    <article class="product-card" data-product-id="${id}">
      <a href="#/product/${id}" class="product-card__media">
        ${productImageTag(product, 'loading="lazy" width="400" height="400"')}
      </a>
      <div class="product-card__body">
        <p class="product-card__category">${escapeHtml(getProductCategory(product))}</p>
        <h3 class="product-card__title">
          <a href="#/product/${id}">${escapeHtml(title)}</a>
        </h3>
        <div class="product-card__meta">
          ${renderStars(getProductRating(product))}
          <span class="product-card__price">${formatPrice(getProductPrice(product))}</span>
        </div>
        <button type="button" class="btn btn--primary btn--sm js-add-cart" data-product-id="${id}">
          Add to cart
        </button>
      </div>
    </article>
  `;
}

/** Skeleton grid for loading state */
function renderProductSkeletonGrid(count) {
  const n = typeof count === "number" ? count : CONFIG.SKELETON_CARD_COUNT;
  const items = Array.from({ length: n }, () => `
    <div class="skeleton-card" aria-hidden="true">
      <div class="skeleton skeleton--media"></div>
      <div class="skeleton skeleton--line short"></div>
      <div class="skeleton skeleton--line"></div>
      <div class="skeleton skeleton--line tiny"></div>
    </div>
  `).join("");
  return `<div class="product-grid product-grid--skeleton">${items}</div>`;
}
