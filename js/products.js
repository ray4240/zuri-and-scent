// =========================================================================
// ZURI & SCENT - PRODUCT CATALOG DATA
// Edit prices, names and sizes here. Prices are in KES.
// =========================================================================

// Dera sizes offered (edit this list if your deras come in different sizes)
const DERA_SIZES = [
  { label: "S" }, { label: "M" }, { label: "L" }, { label: "XL" }, { label: "XXL" }
];

// PERFUMES: each perfume has a `sizes` list of { label, price }.
// To offer more bottle sizes add another entry, e.g. { label: "50ml", price: 2000 }.
// Optional fields: video (plays on the card), mediaPosition (CSS object-position).

const PRODUCTS = [
  // --- BACKLESS TIE-DYE DERAS (KES 800) ---
  {
    id: "dera-01", name: "Lamu Sunburst Backless Dera", category: "dera",
    subCategory: "Backless • Hand-Dyed Tie-Dye", price: 800,
    image: "assets/images/deras/Dera-1.webp", badge: "Backless Dera",
    description: "Halter-neck backless dera in sand, gold and slate-blue tie-dye. Long, flowing and light for warm coastal days.",
    sizes: DERA_SIZES, pairingNote: "Pairs well with Brown Orchid (80ml)"
  },
  {
    id: "dera-02", name: "Diani Coral & Seafoam Backless Dera", category: "dera",
    subCategory: "Backless • Hand-Dyed Tie-Dye", price: 800,
    image: "assets/images/deras/Dera-2.webp", badge: "Backless Dera",
    description: "Coral and deep green starburst tie-dye on white. A halter backless dera made for afternoons and evenings.",
    sizes: DERA_SIZES, pairingNote: "Pairs well with Brown Orchid Rose Edition"
  },
  {
    id: "dera-03", name: "Zanzibar Royal Violet Backless Dera", category: "dera",
    subCategory: "Backless • Tie-Dye", price: 800,
    image: "assets/images/deras/Dera-3.webp", badge: "Backless Dera",
    description: "Rich royal purple halter dera with gold-and-ivory diagonal tie-dye bands.",
    sizes: DERA_SIZES, pairingNote: "Pairs well with Smart Collection No. 02"
  },
  {
    id: "dera-04", name: "Watamu Espresso & Ivory Backless Dera", category: "dera",
    subCategory: "Backless • Hand-Dyed Tie-Dye", price: 800,
    image: "assets/images/deras/Dera-4.webp", badge: "Backless Dera",
    description: "Espresso brown and ivory rib-tie motif in a simple halter backless cut. Easy resort elegance.",
    sizes: DERA_SIZES, pairingNote: "Pairs well with Brown Orchid (80ml)"
  },
  {
    id: "dera-05", name: "Malindi Saffron & Emerald Backless Dera", category: "dera",
    subCategory: "Backless • Hand-Dyed Tie-Dye", price: 800,
    image: "assets/images/deras/Dera-5.webp", badge: "Backless Dera",
    description: "Warm saffron gold bodice with deep forest-emerald tie-dye borders. Light and airy.",
    sizes: DERA_SIZES, pairingNote: "Pairs well with Smart Collection No. 02"
  },

  // --- NORMAL DERAS (KES 600) ---
  {
    id: "dera-06", name: "Kilifi Emerald Bloom Dera", category: "dera",
    subCategory: "Normal Dera • Printed", price: 600,
    image: "assets/images/deras/Dera-6.jpg", badge: "Normal Dera", mediaPosition: "50% 30%",
    description: "Loose, relaxed dera in emerald green with bold white star flowers and a patterned border.",
    sizes: DERA_SIZES, pairingNote: "Pairs well with Brown Orchid Rose Edition"
  },
  {
    id: "dera-07", name: "Shela Garden Leaf Dera", category: "dera",
    subCategory: "Normal Dera • Printed", price: 600,
    image: "assets/images/deras/Dera-7.jpg", video: "assets/images/deras/Dera-7.mp4", badge: "Normal Dera", mediaPosition: "50% 72%",
    description: "Loose short-sleeve dera in white with green leaf and floral print. Comfortable for everyday wear.",
    sizes: DERA_SIZES, pairingNote: "Pairs well with Smart Collection No. 02"
  },
  {
    id: "dera-08", name: "Kikambala Midnight Leopard Dera", category: "dera",
    subCategory: "Normal Dera • Printed", price: 600,
    image: "assets/images/deras/Dera-8.jpg", video: "assets/images/deras/Dera-8.mp4", badge: "Normal Dera", mediaPosition: "50% 72%",
    description: "Loose short-sleeve dera in black and white leopard-style print.",
    sizes: DERA_SIZES, pairingNote: "Pairs well with Smart Collection No. 446"
  },

  // --- WOMEN'S PERFUMES ---
  {
    id: "perf-w-01", name: "Brown Orchid Rose Edition (80ml)", category: "perfume-women",
    subCategory: "Women • Fragrance World", price: 3800,
    image: "assets/images/perfumes/perf-w-01.jpg", badge: "Eau de Parfum • 80ml",
    description: "Fragrance World Eau de Parfum in a pink leather-textured bottle with a satin ribbon. A gift-ready look.",
    sizes: [{ label: "80ml", price: 3800 }], pairingNote: "Pairs well with Diani Coral Dera"
  },
  {
    id: "perf-w-02", name: "Smart Collection No. 02 (100ml)", category: "perfume-women",
    subCategory: "Women • Smart Collection", price: 2500,
    image: "assets/images/perfumes/perf-w-02.jpg", badge: "Eau de Parfum • 100ml",
    description: "Smart Collection Eau de Parfum, 100ml, in a red-toned bottle and box.",
    sizes: [{ label: "100ml", price: 2500 }], pairingNote: "Pairs well with Royal Violet or Saffron Deras"
  },

  // --- MEN'S PERFUMES ---
  {
    id: "perf-m-01", name: "Brown Orchid (80ml)", category: "perfume-men",
    subCategory: "Men • Fragrance World", price: 3800,
    image: "assets/images/perfumes/perf-m-01.jpg", video: "assets/images/perfumes/perf-m-01.mp4", badge: "Eau de Parfum • 80ml",
    description: "Fragrance World Eau de Parfum in a leather-textured bottle with a side ribbon. A free deo spray comes in the box.",
    sizes: [{ label: "80ml", price: 3800 }], pairingNote: "Pairs well with Lamu Sunburst or Watamu Deras"
  },
  {
    id: "perf-m-02", name: "Smart Collection No. 172 Sport (100ml)", category: "perfume-men",
    subCategory: "Men • Smart Collection", price: 2500,
    image: "assets/images/perfumes/perf-m-02.jpg", badge: "Eau de Parfum • 100ml",
    description: "Smart Collection Eau de Parfum, 100ml, in a light yellow-green sport style bottle.",
    sizes: [{ label: "100ml", price: 2500 }], pairingNote: "Everyday and daytime wear"
  },
  {
    id: "perf-m-03", name: "Smart Collection No. 322 (100ml)", category: "perfume-men",
    subCategory: "Men • Smart Collection", price: 2500,
    image: "assets/images/perfumes/perf-m-03.jpg", badge: "Eau de Parfum • 100ml",
    description: "Smart Collection Eau de Parfum, 100ml, in a sleek black bottle and box.",
    sizes: [{ label: "100ml", price: 2500 }], pairingNote: "A dark, evening-ready look"
  },
  {
    id: "perf-m-04", name: "Smart Collection No. 313 (100ml)", category: "perfume-men",
    subCategory: "Men • Smart Collection", price: 2500,
    image: "assets/images/perfumes/perf-m-04.jpg", badge: "Eau de Parfum • 100ml",
    description: "Smart Collection Eau de Parfum, 100ml, in a deep green bottle.",
    sizes: [{ label: "100ml", price: 2500 }], pairingNote: "Everyday wear"
  },
  {
    id: "perf-m-05", name: "Smart Collection No. 446 (25ml)", category: "perfume-men",
    subCategory: "Men • Smart Collection", price: 1500,
    image: "assets/images/perfumes/perf-m-05.jpg", badge: "Eau de Parfum • 25ml",
    description: "Smart Collection Eau de Parfum in a compact 25ml bottle. Easy to carry and gift.",
    sizes: [{ label: "25ml", price: 1500 }], pairingNote: "Travel-size gift"
  }
];

const CURATED_BUNDLES = [
  {
    id: "bundle-01", name: "The Diani Sunset Duo",
    items: "Diani Coral Backless Dera + Brown Orchid Rose Edition (80ml)",
    deraId: "dera-02", perfumeId: "perf-w-01", tag: "Save 5%"
  },
  {
    id: "bundle-02", name: "The Swahili Noir Collection",
    items: "Watamu Espresso Backless Dera + Brown Orchid (80ml)",
    deraId: "dera-04", perfumeId: "perf-m-01", tag: "Save 5%"
  },
  {
    id: "bundle-03", name: "Couples Coastal Escape Set",
    items: "Kilifi Emerald Bloom Dera + Smart Collection No. 172 Sport",
    deraId: "dera-06", perfumeId: "perf-m-02", tag: "His & Hers Gift"
  }
];

// Bundle prices are calculated from the catalog (Dera + Perfume, minus the 5% combo
// discount) so the bundle cards always match what the shopping bag charges.
CURATED_BUNDLES.forEach(bundle => {
  const dera = PRODUCTS.find(p => p.id === bundle.deraId);
  const perfume = PRODUCTS.find(p => p.id === bundle.perfumeId);
  bundle.regularPrice = dera.price + perfume.price;
  bundle.bundlePrice = Math.round(bundle.regularPrice * 0.95);
  bundle.savings = bundle.regularPrice - bundle.bundlePrice;
  bundle.tag = bundle.tag.startsWith("Save") ? "Save KES " + bundle.savings : bundle.tag;
});
