/**
 * Page-level HTML views (pure string templates; no side effects).
 */

function renderHome() {
  const featured = [...PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, 4);
  const cats = getCategories();

  const categoryCards = cats
    .map(
      (c) => `
      <a class="category-chip" href="#/products" data-category="${escapeHtml(c)}">
        <span class="category-chip__label">${escapeHtml(c)}</span>
        <span class="category-chip__arrow" aria-hidden="true">→</span>
      </a>`
    )
    .join("");

  const trustBlocks = COPY.trustItems
    .map(
      (item) => `
      <div class="trust-item">
        <h3 class="trust-item__title">${escapeHtml(item.title)}</h3>
        <p class="trust-item__text">${escapeHtml(item.text)}</p>
      </div>`
    )
    .join("");

  return `
      <section class="hero">
        <div class="hero__content">
          <p class="eyebrow">${escapeHtml(COPY.heroEyebrow)}</p>
          <h1 class="hero__title">${escapeHtml(COPY.heroTitle)}</h1>
          <p class="hero__sub">${escapeHtml(COPY.heroSub)}</p>
          <div class="hero__actions">
            <a class="btn btn--primary" href="#/products">${escapeHtml(COPY.heroPrimaryCta)}</a>
            <a class="btn btn--ghost" href="#/cart">${escapeHtml(COPY.heroSecondaryCta)}</a>
          </div>
        </div>
        <div class="hero__visual" aria-hidden="true" role="presentation"></div>
      </section>

      <section class="section trust-strip" aria-labelledby="trust-heading">
        <h2 id="trust-heading" class="visually-hidden">${escapeHtml(COPY.trustTitle)}</h2>
        <div class="trust-grid">
          ${trustBlocks}
        </div>
      </section>

      <section class="section">
        <div class="section__head">
          <div>
            <h2>${escapeHtml(COPY.categoriesHeading)}</h2>
            <p class="section__sub">${escapeHtml(COPY.categoriesSub)}</p>
          </div>
        </div>
        <div class="category-grid">
          ${categoryCards}
        </div>
      </section>

      <section class="section">
        <div class="section__head">
          <div>
            <h2>${escapeHtml(COPY.featuredHeading)}</h2>
            <p class="section__sub">${escapeHtml(COPY.featuredSub)}</p>
          </div>
          <a class="link" href="#/products">${escapeHtml(COPY.featuredLink)}</a>
        </div>
        <div class="product-grid">
          ${featured.map(renderProductCard).join("")}
        </div>
      </section>
    `;
}

/**
 * @param {{ category: string, sort: string, query: string }} listState
 */
function renderProductsPage(listState) {
  const categories = getCategories();
  const list = filterAndSortProducts(listState);
  const categoryOptions = [
    `<option value="all" ${listState.category === "all" ? "selected" : ""}>All categories</option>`,
    ...categories.map(
      (c) =>
        `<option value="${escapeHtml(c)}" ${listState.category === c ? "selected" : ""}>${escapeHtml(
          c
        )}</option>`
    ),
  ].join("");

  return `
      <section class="section section--tight shop-intro">
        <p class="eyebrow">Catalog</p>
        <h1 class="shop-intro__title">${escapeHtml(COPY.shopIntroTitle)}</h1>
        <p class="shop-intro__sub">${escapeHtml(COPY.shopIntroSub)}</p>
      </section>
      <section class="section section--tight">
        <div class="toolbar">
          <div class="toolbar__filters">
            <label class="field">
              <span class="field__label">Category</span>
              <select id="filter-category" class="input input--select">${categoryOptions}</select>
            </label>
            <label class="field">
              <span class="field__label">Sort</span>
              <select id="filter-sort" class="input input--select">
                <option value="featured" ${listState.sort === "featured" ? "selected" : ""}>Featured (top rated)</option>
                <option value="price-asc" ${listState.sort === "price-asc" ? "selected" : ""}>Price: Low to high</option>
                <option value="price-desc" ${listState.sort === "price-desc" ? "selected" : ""}>Price: High to low</option>
              </select>
            </label>
          </div>
          <p class="toolbar__count">${list.length} product${list.length === 1 ? "" : "s"}</p>
        </div>
        ${
          list.length
            ? `<div class="product-grid">${list.map(renderProductCard).join("")}</div>`
            : `<div class="empty-state"><p>No products match your search or filters.</p><button type="button" class="btn btn--ghost" id="reset-filters">Clear filters</button></div>`
        }
      </section>
    `;
}

function renderProductDetail(id) {
  const product = getProductById(id);
  if (!product) {
    return `
        <section class="section">
          <div class="empty-state">
            <h2 class="empty-state__title">Product not found</h2>
            <p>This item may have been removed or the link is out of date.</p>
            <a class="btn btn--primary" href="#/products">Back to shop</a>
          </div>
        </section>
      `;
  }
  return `
      <section class="section product-detail">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="#/">Home</a>
          <span aria-hidden="true">/</span>
          <a href="#/products">Products</a>
          <span aria-hidden="true">/</span>
          <span class="breadcrumb__current">${escapeHtml(getProductTitle(product))}</span>
        </nav>
        <div class="product-detail__grid">
          <div class="product-detail__media">
            ${productImageTag(product, 'width="900" height="900"')}
          </div>
          <div class="product-detail__info">
            <p class="eyebrow">${escapeHtml(getProductCategory(product))}</p>
            <h1 class="product-detail__title">${escapeHtml(getProductTitle(product))}</h1>
            <div class="product-detail__meta">
              ${renderStars(getProductRating(product))}
              <span class="product-detail__price">${formatPrice(getProductPrice(product))}</span>
            </div>
            <p class="product-detail__desc">${escapeHtml(getProductDescription(product))}</p>
            <p class="product-detail__note">In stock — ships within 1–2 business days.</p>
            <div class="product-detail__actions">
              <button type="button" class="btn btn--primary js-add-cart" data-product-id="${product.id}">
                Add to cart
              </button>
              <a class="btn btn--ghost" href="#/products">Continue shopping</a>
            </div>
          </div>
        </div>
      </section>
    `;
}

function renderCart() {
  const { subtotal, lines } = getCartDetails();
  if (!lines.length) {
    return `
        <section class="section">
          <div class="empty-state">
            <h2>Your cart is empty</h2>
            <p>When you add items, they appear here and stay saved on this device.</p>
            <a class="btn btn--primary" href="#/products">Start shopping</a>
          </div>
        </section>
      `;
  }

  const rows = lines
    .map(
      ({ product, quantity, lineTotal }) => `
        <tr class="cart-row" data-product-id="${product.id}">
          <td class="cart__cell cart__cell--product" data-label="Product">
            <a href="#/product/${product.id}" class="cart__thumb">
              ${productImageTag(product, 'width="72" height="72" loading="lazy"')}
            </a>
            <div class="cart__product-text">
              <a class="cart__title" href="#/product/${product.id}">${escapeHtml(getProductTitle(product))}</a>
              <p class="cart__meta">${escapeHtml(getProductCategory(product))}</p>
            </div>
          </td>
          <td class="cart__cell" data-label="Price">${formatPrice(getProductPrice(product))}</td>
          <td class="cart__cell cart__cell--qty" data-label="Quantity">
            <div class="qty" data-product-id="${product.id}">
              <button type="button" class="qty__btn js-qty-dec" aria-label="Decrease quantity">−</button>
              <input class="qty__input js-qty-input" type="number" min="1" step="1" value="${quantity}" inputmode="numeric" aria-label="Quantity for ${escapeHtml(getProductTitle(product))}" />
              <button type="button" class="qty__btn js-qty-inc" aria-label="Increase quantity">+</button>
            </div>
          </td>
          <td class="cart__cell cart__cell--right cart__cell--line-total" data-label="Line total">${formatPrice(lineTotal)}</td>
          <td class="cart__cell cart__cell--right cart__cell--remove" data-label="">
            <button type="button" class="btn btn--text js-remove-line" data-product-id="${product.id}">Remove</button>
          </td>
        </tr>
      `
    )
    .join("");

  return `
      <section class="section cart-page">
        <h1 class="page-title">Shopping cart</h1>
        <p class="cart-page__lead">Review your items and proceed to secure checkout when you are ready.</p>
        <div class="cart-layout">
          <div class="cart-table-wrap">
            <table class="cart-table">
              <thead>
                <tr>
                  <th scope="col">Product</th>
                  <th scope="col">Price</th>
                  <th scope="col">Qty</th>
                  <th scope="col" class="cart-table__right">Total</th>
                  <th scope="col"><span class="visually-hidden">Actions</span></th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
          <aside class="cart-summary card">
            <h2 class="cart-summary__title">Order summary</h2>
            <dl class="cart-summary__rows">
              <div><dt>Subtotal</dt><dd>${formatPrice(subtotal)}</dd></div>
              <div><dt>Shipping</dt><dd class="muted">Free over $75 — shown at checkout</dd></div>
            </dl>
            <p class="cart-summary__total">
              <span>Estimated total</span>
              <strong>${formatPrice(subtotal)}</strong>
            </p>
            <a class="btn btn--primary btn--block" href="#/checkout">Proceed to checkout</a>
            <a class="btn btn--ghost btn--block" href="#/products">Continue shopping</a>
          </aside>
        </div>
      </section>
    `;
}

function renderCheckout() {
  const { subtotal, lines } = getCartDetails();
  if (!lines.length) {
    return `
        <section class="section">
          <div class="empty-state">
            <p>Your cart is empty.</p>
            <a class="btn btn--primary" href="#/products">Shop the catalog</a>
          </div>
        </section>
      `;
  }

  return `
      <section class="section checkout">
        <h1 class="page-title">Checkout</h1>
        <p class="checkout__note">Demo checkout only — no payment is processed and no data is sent to a server.</p>
        <div class="checkout__grid">
          <form class="checkout__form card" id="checkout-form">
            <h2>Contact &amp; shipping</h2>
            <p class="checkout__form-hint">Fields marked below are required for this demo form.</p>
            <div class="form-grid">
              <label class="field">
                <span class="field__label">Full name</span>
                <input class="input" name="name" type="text" autocomplete="name" required placeholder="Alex Johnson" />
              </label>
              <label class="field">
                <span class="field__label">Email</span>
                <input class="input" name="email" type="email" autocomplete="email" required placeholder="you@example.com" />
              </label>
              <label class="field field--full">
                <span class="field__label">Street address</span>
                <input class="input" name="address" type="text" autocomplete="street-address" required placeholder="123 Main Street, Apt 4" />
              </label>
              <label class="field">
                <span class="field__label">City</span>
                <input class="input" name="city" type="text" autocomplete="address-level2" required placeholder="San Francisco" />
              </label>
              <label class="field">
                <span class="field__label">Postal code</span>
                <input class="input" name="zip" type="text" inputmode="numeric" autocomplete="postal-code" required placeholder="94102" />
              </label>
            </div>
            <button type="submit" class="btn btn--primary btn--block">Place demo order</button>
          </form>
          <aside class="card checkout__summary">
            <h2>Your bag</h2>
            <ul class="checkout__lines">
              ${lines
                .map(
                  (l) => `
                <li>
                  <span class="checkout__line-title">${escapeHtml(getProductTitle(l.product))} <span class="checkout__qty">× ${l.quantity}</span></span>
                  <span>${formatPrice(l.lineTotal)}</span>
                </li>`
                )
                .join("")}
            </ul>
            <p class="checkout__total">
              <span>Total</span>
              <strong>${formatPrice(subtotal)}</strong>
            </p>
          </aside>
        </div>
      </section>
    `;
}

function renderOrderSuccess() {
  return `
      <section class="section">
        <div class="empty-state success">
          <h2>Thank you for your order</h2>
          <p>Your demo purchase is complete. We cleared your cart so you can keep exploring the store.</p>
          <a class="btn btn--primary" href="#/products">Continue shopping</a>
        </div>
      </section>
    `;
}
