/**
 * Product catalog — dummy data (28 items).
 * Images use local relative paths: images/product{id}.jpg (see /images folder).
 *
 * @type {Array<{
 *   id: number,
 *   title: string,
 *   price: number,
 *   rating: number,
 *   description: string,
 *   image: string,
 *   category: string
 * }>}
 */
const PRODUCTS = [
  {
    id: 1,
    title: "Wireless Noise-Cancelling Headphones",
    price: 249.99,
    rating: 4.7,
    description:
      "Premium over-ear headphones with adaptive noise cancellation and a 30-hour battery for long flights or focused work. Memory-foam ear cushions and a fold-flat case make travel effortless.",
    image: "images/product1.jpg",
    category: "Electronics",
  },
  {
    id: 2,
    title: "Minimalist Mechanical Keyboard",
    price: 159.0,
    rating: 4.5,
    description:
      "Compact 75% layout with hot-swappable switches and a matte aluminum frame. Factory-lubed stabilizers deliver a smooth, quiet typing profile ideal for home offices.",
    image: "images/product2.jpg",
    category: "Electronics",
  },
  {
    id: 3,
    title: "Smart Watch Pro",
    price: 399.0,
    rating: 4.8,
    description:
      "Always-on display, ECG-ready sensors, and sleep staging in a slim titanium case. Water resistant to 50 meters with multi-day battery when always-on is disabled.",
    image: "images/product3.jpg",
    category: "Electronics",
  },
  {
    id: 4,
    title: "4K Action Camera Kit",
    price: 279.0,
    rating: 4.4,
    description:
      "Shoot stabilized 4K at 60fps with a wide dynamic range for outdoor adventures. Includes dual batteries, a chest mount, and a waterproof housing rated to 40 meters.",
    image: "images/product4.jpg",
    category: "Electronics",
  },
  {
    id: 5,
    title: "Portable Bluetooth Speaker",
    price: 89.0,
    rating: 4.6,
    description:
      "360° sound and IP67 dust-and-water resistance for poolside playlists or camping trips. Pair two units for stereo and enjoy up to 16 hours per charge.",
    image: "images/product5.jpg",
    category: "Electronics",
  },
  {
    id: 6,
    title: "USB-C Laptop Hub (7-in-1)",
    price: 54.99,
    rating: 4.3,
    description:
      "Expand one USB-C port into HDMI 4K, SD/microSD readers, three USB-A ports, and pass-through charging up to 100W. Aluminum shell stays cool under load.",
    image: "images/product6.jpg",
    category: "Electronics",
  },
  {
    id: 7,
    title: "Organic Cotton Crewneck Tee",
    price: 38.0,
    rating: 4.3,
    description:
      "Mid-weight organic cotton with a relaxed fit and reinforced shoulder seams. Garment-dyed for a soft, lived-in color that deepens beautifully over time.",
    image: "images/product7.jpg",
    category: "Clothing",
  },
  {
    id: 8,
    title: "Merino Wool Zip Hoodie",
    price: 128.0,
    rating: 4.6,
    description:
      "Temperature-regulating merino blend with a two-way zip and zippered hand pockets. Layer it under a coat in winter or wear solo on cool spring evenings.",
    image: "images/product8.jpg",
    category: "Clothing",
  },
  {
    id: 9,
    title: "Slim-Fit Selvedge Denim",
    price: 98.0,
    rating: 4.4,
    description:
      "Japanese selvedge denim with a modern taper from knee to ankle. Rigid at first, it molds to your shape and develops unique fading with everyday wear.",
    image: "images/product9.jpg",
    category: "Clothing",
  },
  {
    id: 10,
    title: "Lightweight Packable Rain Jacket",
    price: 112.0,
    rating: 4.5,
    description:
      "Seam-sealed shell that packs into its own pocket for travel. Adjustable hood and cuffs keep storms out without the crinkly feel of cheaper shells.",
    image: "images/product10.jpg",
    category: "Clothing",
  },
  {
    id: 11,
    title: "Brushed Flannel Shirt",
    price: 64.0,
    rating: 4.2,
    description:
      "Double-brushed cotton flannel in a classic plaid with mother-of-pearl buttons. Slightly relaxed through the chest for easy layering over tees.",
    image: "images/product11.jpg",
    category: "Clothing",
  },
  {
    id: 12,
    title: "Performance Joggers",
    price: 72.0,
    rating: 4.5,
    description:
      "Four-way stretch fabric with zippered back pocket and tapered legs. Moisture-wicking finish keeps you comfortable from warm-ups to coffee runs.",
    image: "images/product12.jpg",
    category: "Clothing",
  },
  {
    id: 13,
    title: "Trail Running Shoes",
    price: 145.0,
    rating: 4.7,
    description:
      "Aggressive Vibram® outsole with a protective rock plate and breathable engineered mesh. Gusseted tongue keeps debris out on technical singletrack.",
    image: "images/product13.jpg",
    category: "Shoes",
  },
  {
    id: 14,
    title: "Classic Leather Sneakers",
    price: 118.0,
    rating: 4.6,
    description:
      "Full-grain leather upper with a cushioned PU midsole and rubber cupsole. Removable insole accommodates custom orthotics without sacrificing style.",
    image: "images/product14.jpg",
    category: "Shoes",
  },
  {
    id: 15,
    title: "Chelsea Boots",
    price: 198.0,
    rating: 4.5,
    description:
      "Goodyear-welted construction with a slim almond toe and elastic side panels. Leather lining and stacked heel work equally well with denim or tailored trousers.",
    image: "images/product15.jpg",
    category: "Shoes",
  },
  {
    id: 16,
    title: "Recovery Slide Sandals",
    price: 48.0,
    rating: 4.4,
    description:
      "Contoured footbed with firm arch support and a textured outsole for wet locker rooms. Antimicrobial top layer helps control odor after long shifts.",
    image: "images/product16.jpg",
    category: "Shoes",
  },
  {
    id: 17,
    title: "Leather Weekender Bag",
    price: 220.0,
    rating: 4.5,
    description:
      "Full-grain leather with solid brass hardware and a detachable shoulder strap. Meets most airline personal-item dimensions with room for a laptop sleeve.",
    image: "images/product17.jpg",
    category: "Accessories",
  },
  {
    id: 18,
    title: "Stainless Steel Insulated Bottle",
    price: 32.0,
    rating: 4.8,
    description:
      "Double-wall vacuum insulation keeps drinks cold for 24 hours or hot for 12. Powder-coated finish resists scratches; wide mouth fits standard ice cubes.",
    image: "images/product18.jpg",
    category: "Accessories",
  },
  {
    id: 19,
    title: "Polarized Aviator Sunglasses",
    price: 142.0,
    rating: 4.5,
    description:
      "Lightweight titanium frame with polarized glass lenses and adjustable nose pads. Includes a hard case and microfiber pouch for travel.",
    image: "images/product19.jpg",
    category: "Accessories",
  },
  {
    id: 20,
    title: "RFID Slim Wallet",
    price: 56.0,
    rating: 4.4,
    description:
      "Holds 8 cards plus folded bills in a profile slim enough for front pockets. RFID-blocking layer helps shield contactless cards from skimming.",
    image: "images/product20.jpg",
    category: "Accessories",
  },
  {
    id: 21,
    title: "Merino Wool Beanie",
    price: 34.0,
    rating: 4.3,
    description:
      "Rib-knit merino that regulates temperature and resists odors better than synthetic yarns. One size stretches to fit most adults comfortably.",
    image: "images/product21.jpg",
    category: "Accessories",
  },
  {
    id: 22,
    title: "Ceramic Pour-Over Coffee Set",
    price: 64.5,
    rating: 4.5,
    description:
      "Hand-glazed dripper and server sized for 1–2 cups with spiral ribs for even extraction. Dishwasher-safe glaze makes daily cleanup simple.",
    image: "images/product22.jpg",
    category: "Home",
  },
  {
    id: 23,
    title: "Linen Throw Blanket",
    price: 79.0,
    rating: 4.2,
    description:
      "Breathable European linen in a neutral fringe-trimmed edge. Softens with each wash while staying durable enough for sofas, reading nooks, and guests.",
    image: "images/product23.jpg",
    category: "Home",
  },
  {
    id: 24,
    title: "LED Desk Lamp with Wireless Charging",
    price: 89.99,
    rating: 4.6,
    description:
      "Adjustable color temperature from warm candlelight to cool focus modes. Built-in Qi charger powers phones overnight with touch dimming on the base.",
    image: "images/product24.jpg",
    category: "Home",
  },
  {
    id: 25,
    title: "Hardcover Recipe Journal",
    price: 28.0,
    rating: 4.7,
    description:
      "Lay-flat binding with labeled sections for ingredients, steps, and tasting notes. Acid-free paper accepts pen or pencil without ghosting.",
    image: "images/product25.jpg",
    category: "Home",
  },
  {
    id: 26,
    title: "Cast Iron Skillet (10\")",
    price: 44.0,
    rating: 4.8,
    description:
      "Pre-seasoned cast iron ready for searing steaks, baking cornbread, or campfire cooking. Helper handle and pour spouts make maneuvering safer when hot.",
    image: "images/product26.jpg",
    category: "Home",
  },
  {
    id: 27,
    title: "Scented Soy Candle Trio",
    price: 42.0,
    rating: 4.4,
    description:
      "Three 5 oz tins with cotton wicks and phthalate-free fragrances inspired by cedar, citrus, and sea salt. Burn time up to 25 hours each.",
    image: "images/product27.jpg",
    category: "Home",
  },
  {
    id: 28,
    title: "Cordless Stick Vacuum",
    price: 189.0,
    rating: 4.5,
    description:
      "Lightweight stick converts to a handheld for stairs and upholstery. HEPA filtration captures fine dust; wall mount stores the unit and charges the battery.",
    image: "images/product28.jpg",
    category: "Home",
  },
];

/** @returns {string[]} Unique categories from PRODUCTS */
function getCategories() {
  return [...new Set(PRODUCTS.map((p) => p.category))].sort();
}

/**
 * @param {number} id
 * @returns {typeof PRODUCTS[0] | undefined}
 */
function getProductById(id) {
  if (typeof id !== "number" || Number.isNaN(id)) return undefined;
  return PRODUCTS.find((p) => p.id === id);
}

/**
 * Normalize catalog: `title` only (merge legacy `name`), defaults, valid image paths.
 * Logs a compact table to the console for debugging.
 */
(function initProductCatalog() {
  PRODUCTS.forEach((p) => {
    if (p.name != null && (p.title == null || String(p.title).trim() === "")) {
      p.title = p.name;
    }
    try {
      delete p.name;
    } catch (_) {
      /* ignore */
    }

    p.title = String(p.title || "Untitled product").trim() || "Untitled product";
    p.category = String(p.category || "General").trim() || "General";
    p.description = String(p.description || "").trim() || "No description available.";

    const price = Number(p.price);
    p.price = Number.isNaN(price) ? 0 : price;

    let r = Number(p.rating);
    if (Number.isNaN(r)) r = 0;
    p.rating = Math.min(5, Math.max(0, r));

    const img = p.image != null ? String(p.image).trim() : "";
    p.image = img || `images/product${p.id}.jpg`;
  });

  if (typeof console !== "undefined") {
    console.log("[Nova Market] Catalog ready:", PRODUCTS.length, "products");
    console.table(
      PRODUCTS.map((x) => ({
        id: x.id,
        title: x.title,
        image: x.image,
      }))
    );
  }
})();
