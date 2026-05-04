/**
 * Cart state persisted in localStorage.
 * Cart line shape: { productId: number, quantity: number }
 */
const CART_STORAGE_KEY = "ecommerce_cart_v1";

function roundMoney(n) {
  return Math.round(n * 100) / 100;
}

/** @returns {Array<{ productId: number, quantity: number }>} */
function loadCartLines() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (l) =>
        l &&
        typeof l.productId === "number" &&
        typeof l.quantity === "number" &&
        l.quantity > 0
    );
  } catch {
    return [];
  }
}

/** Remove lines whose products no longer exist (e.g. after catalog updates). */
function pruneInvalidCartLines() {
  const lines = loadCartLines();
  const valid = lines.filter((l) => getProductById(l.productId));
  if (valid.length !== lines.length) saveCartLines(valid);
}

/** @param {Array<{ productId: number, quantity: number }>} lines */
function saveCartLines(lines) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
}

/** @param {number} productId */
function addToCart(productId, quantity = 1) {
  if (!getProductById(productId)) return;
  const lines = loadCartLines();
  const existing = lines.find((l) => l.productId === productId);
  if (existing) existing.quantity += quantity;
  else lines.push({ productId, quantity: Math.max(1, quantity) });
  saveCartLines(lines);
  dispatchCartUpdated();
}

/** @param {number} productId @param {number} quantity */
function setLineQuantity(productId, quantity) {
  if (!getProductById(productId)) return;
  let lines = loadCartLines();
  if (quantity <= 0) {
    lines = lines.filter((l) => l.productId !== productId);
  } else {
    const line = lines.find((l) => l.productId === productId);
    if (line) line.quantity = quantity;
    else lines.push({ productId, quantity });
  }
  saveCartLines(lines);
  dispatchCartUpdated();
}

/** @param {number} productId */
function removeFromCart(productId) {
  const lines = loadCartLines().filter((l) => l.productId !== productId);
  saveCartLines(lines);
  dispatchCartUpdated();
}

function clearCart() {
  saveCartLines([]);
  dispatchCartUpdated();
}

/** @returns {number} Total number of items (sum of quantities) */
function getCartItemCount() {
  return loadCartLines().reduce((sum, l) => sum + l.quantity, 0);
}

/**
 * @returns {{ subtotal: number, lines: Array<{ product: typeof PRODUCTS[0], quantity: number, lineTotal: number }> }}
 */
function getCartDetails() {
  const lines = loadCartLines();
  const details = [];
  let subtotal = 0;
  for (const line of lines) {
    const product = getProductById(line.productId);
    if (!product) continue;
    const lineTotal = roundMoney(product.price * line.quantity);
    subtotal = roundMoney(subtotal + lineTotal);
    details.push({ product, quantity: line.quantity, lineTotal });
  }
  return { subtotal, lines: details };
}

function dispatchCartUpdated() {
  window.dispatchEvent(new CustomEvent("cart:updated"));
}
