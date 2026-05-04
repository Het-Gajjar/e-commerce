/**
 * Application bootstrap: router, listing state, and view event bindings.
 */
(function () {
  const root = document.getElementById("app-root");
  const searchInput = document.getElementById("nav-search");
  const cartBadge = document.getElementById("cart-count");

  if (!root) return;

  pruneInvalidCartLines();

  /** @type {{ category: string, sort: string, query: string }} */
  const listState = {
    category: "all",
    sort: "featured",
    query: "",
  };

  function syncCartBadge() {
    if (!cartBadge) return;
    const n = getCartItemCount();
    cartBadge.textContent = String(n);
    cartBadge.hidden = n === 0;
  }

  function parseRoute() {
    const hash = (location.hash || "#/").replace(/^#/, "") || "/";
    const parts = hash.split("/").filter(Boolean);
    const name = parts[0] || "home";
    if (name === "product" && parts[1]) {
      return { name: "product", id: Number(parts[1]) };
    }
    if (name === "products") return { name: "products" };
    if (name === "cart") return { name: "cart" };
    if (name === "checkout") return { name: "checkout" };
    return { name: "home" };
  }

  function navigate(path) {
    location.hash = path.startsWith("#") ? path : `#${path}`;
  }

  function withSkeleton(renderFn) {
    root.innerHTML = renderProductSkeletonGrid();
    requestAnimationFrame(() => {
      setTimeout(() => {
        root.innerHTML = renderFn();
        bindViewHandlers();
      }, CONFIG.SKELETON_DELAY_MS);
    });
  }

  function bindViewHandlers() {
    root.querySelectorAll(".js-add-cart").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.getAttribute("data-product-id"));
        if (!getProductById(id)) return;
        addToCart(id, 1);
        btn.classList.add("btn--pulse");
        setTimeout(() => btn.classList.remove("btn--pulse"), 400);
      });
    });

    root.querySelectorAll(".category-chip").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        const cat = el.getAttribute("data-category");
        listState.category = cat && cat.length ? cat : "all";
        navigate("/products");
      });
    });

    const cat = document.getElementById("filter-category");
    if (cat) {
      cat.addEventListener("change", () => {
        listState.category = cat.value;
        root.innerHTML = renderProductsPage(listState);
        bindViewHandlers();
      });
    }

    const sort = document.getElementById("filter-sort");
    if (sort) {
      sort.addEventListener("change", () => {
        listState.sort = sort.value;
        root.innerHTML = renderProductsPage(listState);
        bindViewHandlers();
      });
    }

    const reset = document.getElementById("reset-filters");
    if (reset) {
      reset.addEventListener("click", () => {
        listState.category = "all";
        listState.sort = "featured";
        listState.query = "";
        if (searchInput) searchInput.value = "";
        root.innerHTML = renderProductsPage(listState);
        bindViewHandlers();
      });
    }

    root.querySelectorAll(".js-qty-dec").forEach((btn) => {
      btn.addEventListener("click", () => {
        const wrap = btn.closest(".qty");
        const id = Number(wrap.getAttribute("data-product-id"));
        const input = wrap.querySelector(".js-qty-input");
        const cur = Math.max(1, Math.floor(Number(input.value)) || 1);
        if (cur <= 1) {
          removeFromCart(id);
        } else {
          const next = cur - 1;
          input.value = String(next);
          setLineQuantity(id, next);
        }
        refreshCartOrCheckout();
      });
    });

    root.querySelectorAll(".js-qty-inc").forEach((btn) => {
      btn.addEventListener("click", () => {
        const wrap = btn.closest(".qty");
        const id = Number(wrap.getAttribute("data-product-id"));
        const input = wrap.querySelector(".js-qty-input");
        const next = Math.max(1, Math.floor(Number(input.value)) || 1) + 1;
        input.value = String(next);
        setLineQuantity(id, next);
        refreshCartOrCheckout();
      });
    });

    root.querySelectorAll(".js-qty-input").forEach((input) => {
      input.addEventListener("change", () => {
        const wrap = input.closest(".qty");
        const id = Number(wrap.getAttribute("data-product-id"));
        let v = Math.floor(Number(input.value));
        if (Number.isNaN(v) || v < 1) v = 1;
        input.value = String(v);
        setLineQuantity(id, v);
        refreshCartOrCheckout();
      });
    });

    root.querySelectorAll(".js-remove-line").forEach((btn) => {
      btn.addEventListener("click", () => {
        removeFromCart(Number(btn.getAttribute("data-product-id")));
        refreshCartOrCheckout();
      });
    });

    const checkoutForm = document.getElementById("checkout-form");
    if (checkoutForm) {
      checkoutForm.addEventListener("submit", (e) => {
        e.preventDefault();
        clearCart();
        root.innerHTML = renderOrderSuccess();
        syncCartBadge();
      });
    }
  }

  function refreshCartOrCheckout() {
    const route = parseRoute();
    if (route.name === "cart") {
      root.innerHTML = renderCart();
      bindViewHandlers();
    } else if (route.name === "checkout") {
      root.innerHTML = renderCheckout();
      bindViewHandlers();
    }
  }

  function renderRoute() {
    const route = parseRoute();
    console.log("[Nova Market] Rendering view:", route.name, route);
    document.body.dataset.page = route.name;

    const run = () => {
      if (route.name === "home") root.innerHTML = renderHome();
      else if (route.name === "products") root.innerHTML = renderProductsPage(listState);
      else if (route.name === "product") root.innerHTML = renderProductDetail(route.id);
      else if (route.name === "cart") root.innerHTML = renderCart();
      else if (route.name === "checkout") root.innerHTML = renderCheckout();
      else root.innerHTML = renderHome();
      bindViewHandlers();
    };

    if (route.name === "products") withSkeleton(() => renderProductsPage(listState));
    else if (route.name === "product" && getProductById(route.id)) {
      withSkeleton(() => renderProductDetail(route.id));
    } else run();
  }

  let searchTid;
  function onSearchInput() {
    clearTimeout(searchTid);
    searchTid = setTimeout(() => {
      listState.query = searchInput ? searchInput.value : "";
      const route = parseRoute();
      if (route.name !== "products") navigate("/products");
      else {
        root.innerHTML = renderProductsPage(listState);
        bindViewHandlers();
      }
    }, 200);
  }

  window.addEventListener("hashchange", renderRoute);
  window.addEventListener("cart:updated", syncCartBadge);

  if (searchInput) {
    searchInput.addEventListener("input", onSearchInput);
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        listState.query = searchInput.value;
        if (parseRoute().name === "products") {
          root.innerHTML = renderProductsPage(listState);
          bindViewHandlers();
        } else {
          navigate("/products");
        }
      }
    });
  }

  syncCartBadge();
  renderRoute();
})();
