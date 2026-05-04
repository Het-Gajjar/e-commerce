/**
 * Product listing: search, category filter, sort.
 * @param {{ category: string, sort: string, query: string }} state
 * @returns {typeof PRODUCTS}
 */
function filterAndSortProducts(state) {
  let list = [...PRODUCTS];
  const q = state.query.trim().toLowerCase();

  if (q) {
    list = list.filter(
      (p) =>
        getProductTitle(p).toLowerCase().includes(q) ||
        getProductDescription(p).toLowerCase().includes(q) ||
        getProductCategory(p).toLowerCase().includes(q)
    );
  }

  if (state.category !== "all") {
    list = list.filter((p) => p.category === state.category);
  }

  if (state.sort === "price-asc") {
    list.sort(
      (a, b) => getProductPrice(a) - getProductPrice(b) || getProductTitle(a).localeCompare(getProductTitle(b))
    );
  } else if (state.sort === "price-desc") {
    list.sort(
      (a, b) => getProductPrice(b) - getProductPrice(a) || getProductTitle(a).localeCompare(getProductTitle(b))
    );
  } else {
    list.sort((a, b) => {
      if (getProductRating(b) !== getProductRating(a)) return getProductRating(b) - getProductRating(a);
      return getProductTitle(a).localeCompare(getProductTitle(b));
    });
  }

  return list;
}
