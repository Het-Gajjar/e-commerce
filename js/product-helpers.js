/**
 * Normalized access to product fields — single source of truth for title & image.
 * Catalog uses `title` only; legacy `name` is copied into `title` during init.
 */

/**
 * @param {object | null | undefined} product
 * @returns {string}
 */
function getProductTitle(product) {
  if (!product || typeof product !== "object") return "Product";
  const raw = product.title != null ? product.title : product.name;
  const s = String(raw == null ? "" : raw).trim();
  return s || "Untitled product";
}

/**
 * Primary image src (relative path or absolute URL).
 * @param {object | null | undefined} product
 * @returns {string}
 */
function getProductImageSrc(product) {
  const fallback = CONFIG && CONFIG.IMAGE_FALLBACK ? CONFIG.IMAGE_FALLBACK : "https://via.placeholder.com/300";
  if (!product || typeof product !== "object") return fallback;
  const id = typeof product.id === "number" && !Number.isNaN(product.id) ? product.id : 0;
  const raw = product.image != null ? product.image : id ? `images/product${id}.jpg` : "";
  const s = String(raw).trim();
  return s || fallback;
}

/**
 * Safe numeric rating for stars (0–5).
 * @param {object | null | undefined} product
 */
function getProductRating(product) {
  if (!product || typeof product !== "object") return 0;
  const r = Number(product.rating);
  if (Number.isNaN(r)) return 0;
  return Math.min(5, Math.max(0, r));
}

/**
 * @param {object | null | undefined} product
 */
function getProductCategory(product) {
  if (!product || typeof product !== "object") return "General";
  return String(product.category || "General").trim() || "General";
}

/**
 * @param {object | null | undefined} product
 */
function getProductDescription(product) {
  if (!product || typeof product !== "object") return "No description available.";
  return String(product.description || "").trim() || "No description available.";
}

/**
 * @param {object | null | undefined} product
 */
function getProductPrice(product) {
  if (!product || typeof product !== "object") return 0;
  const n = Number(product.price);
  return Number.isNaN(n) ? 0 : n;
}
