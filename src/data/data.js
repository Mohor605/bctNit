// ─────────────────────────────────────
//  data.js  —  All static data & constants
// ─────────────────────────────────────

export const products = [
  { id: 1,  name: "Accu-Check Active Test Strip",  price: 112, mrp: 150, category: "Diabetes", rating: 4.5, reviews: 234, badge: "SALE", img: "🩸", desc: "Accurate blood glucose monitoring strips" },
  { id: 2,  name: "Omron HEM-8712 BP Monitor",     price: 150, mrp: 200, category: "Eye Care",  rating: 4.3, reviews: 187, badge: "HOT",  img: "💊", desc: "Digital blood pressure monitor with memory" },
  { id: 3,  name: "Sugar Substitute Tabs",          price: 85,  mrp: 100, category: "Sugar",     rating: 4.1, reviews: 95,  badge: null,   img: "🍬", desc: "Zero calorie natural sweetener tablets" },
  { id: 4,  name: "Juices & Vinegars Pack",         price: 220, mrp: 260, category: "Wellness",  rating: 4.6, reviews: 310, badge: "NEW",  img: "🧃", desc: "Organic apple cider vinegar combo pack" },
  { id: 5,  name: "Vitamins & Medicines Kit",       price: 340, mrp: 400, category: "Vitamins",  rating: 4.8, reviews: 512, badge: "SALE", img: "💊", desc: "Complete multivitamin daily kit" },
  { id: 6,  name: "Dental Care Combo",              price: 190, mrp: 230, category: "Dental",    rating: 4.2, reviews: 142, badge: null,   img: "🦷", desc: "Whitening toothpaste + mouthwash combo" },
  { id: 7,  name: "Eye Care Drops 10ml",            price: 75,  mrp: 95,  category: "Eye Care",  rating: 4.4, reviews: 88,  badge: "HOT",  img: "👁️", desc: "Lubricating eye drops for dry eyes" },
  { id: 8,  name: "Wellness Herbal Pack",           price: 299, mrp: 350, category: "Wellness",  rating: 4.7, reviews: 265, badge: "NEW",  img: "🌿", desc: "Ayurvedic herbal wellness supplement pack" },
  { id: 9,  name: "Calcium + D3 Tablets",           price: 160, mrp: 200, category: "Vitamins",  rating: 4.5, reviews: 198, badge: "SALE", img: "🦴", desc: "Bone health supplement with Vitamin D3" },
  { id: 10, name: "Antiseptic Cream 20g",           price: 55,  mrp: 70,  category: "Wellness",  rating: 4.0, reviews: 77,  badge: null,   img: "🧴", desc: "Fast healing antiseptic for cuts & burns" },
  { id: 11, name: "Glucometer Device",              price: 599, mrp: 750, category: "Diabetes",  rating: 4.9, reviews: 421, badge: "HOT",  img: "📟", desc: "Smart glucometer with app connectivity" },
  { id: 12, name: "Oral B Pro Brush",               price: 280, mrp: 320, category: "Dental",    rating: 4.6, reviews: 303, badge: "NEW",  img: "🪥", desc: "Electric toothbrush with 2 modes" },
];

export const categories = ["All", "Diabetes", "Eye Care", "Wellness", "Dental", "Vitamins", "Sugar"];

export const SCREENS = {
  HOME:     "home",
  CART:     "cart",
  CHECKOUT: "checkout",
  PROFILE:  "profile",
  ORDERS:   "orders",
};

export const NAV_ITEMS = [
  { icon: "🏠", label: "Home",     s: SCREENS.HOME },
  { icon: "💊", label: "Products", s: SCREENS.HOME },
  { icon: "🛒", label: "Cart",     s: SCREENS.CART },
  { icon: "📋", label: "Orders",   s: SCREENS.ORDERS },
  { icon: "👤", label: "Profile",  s: SCREENS.PROFILE },
];

export const STATS = [
  { label: "Total Products",  value: "1,200+",  icon: "💊", bg: "#dbeafe" },
  { label: "Happy Customers", value: "45,000+", icon: "😊", bg: "#dcfce7" },
  { label: "Orders Today",    value: "328",     icon: "📦", bg: "#fef9c3" },
  { label: "Cities Served",   value: "120+",    icon: "🗺️", bg: "#fce7f3" },
];

export const ORDERS_DATA = [
  { id: "NMD8842", date: "18 Feb 2026", items: "Accu-Check Strip × 2, Vitamins Kit",  status: "Delivered",  total: 564, color: "#10b981", bg: "#f0fdf4" },
  { id: "NMD7731", date: "14 Feb 2026", items: "BP Monitor, Eye Drops",               status: "In Transit", total: 225, color: "#f59e0b", bg: "#fefce8" },
  { id: "NMD6620", date: "10 Feb 2026", items: "Dental Combo × 1",                    status: "Processing", total: 190, color: "#3b82f6", bg: "#eff6ff" },
];

export const PROFILE_ACCOUNT = [
  ["✏️", "Edit Profile",      "Update your personal info"],
  ["💊", "My Prescriptions",  "Upload and manage prescriptions"],
  ["📍", "Saved Addresses",   "2 saved locations"],
  ["💳", "Payment Methods",   "Cards & UPI saved"],
];

export const PROFILE_SUPPORT = [
  ["🔔", "Notifications", "Manage alerts"],
  ["❓", "FAQ & Help",    "Get answers"],
  ["📞", "Contact Us",    "24/7 support"],
];