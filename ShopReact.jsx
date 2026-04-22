import { useState, useReducer, createContext, useContext } from "react";

// ─────────────────────────────────────────────
// 1. CART CONTEXT — global state for cart items
// ─────────────────────────────────────────────
const CartContext = createContext();

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const exists = state.find(i => i.id === action.item.id);
      if (exists) return state.map(i => i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i);
      return [...state, { ...action.item, qty: 1 }];
    }
    case "REMOVE":
      return state.filter(i => i.id !== action.id);
    case "INC":
      return state.map(i => i.id === action.id ? { ...i, qty: i.qty + 1 } : i);
    case "DEC":
      return state.map(i => i.id === action.id ? { ...i, qty: Math.max(1, i.qty - 1) } : i);
    default:
      return state;
  }
}

function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);
  return <CartContext.Provider value={{ cart, dispatch }}>{children}</CartContext.Provider>;
}

const useCart = () => useContext(CartContext);

// ─────────────────────────────────────────────
// 2. MOCK DATA
// ─────────────────────────────────────────────
const PRODUCTS = [
  { id: 1, name: "Wireless Headphones", brand: "SoundWave", price: 2499, originalPrice: 3999, rating: 4.5, reviews: 1284, badge: "Best Seller", color: "#6366f1", emoji: "🎧", desc: "Premium 40hr battery, active noise cancellation, foldable design.", tags: ["Electronics", "Audio"] },
  { id: 2, name: "Mechanical Keyboard", brand: "TypeForce", price: 3799, originalPrice: 5499, rating: 4.7, reviews: 876, badge: "Top Rated", color: "#0ea5e9", emoji: "⌨️", desc: "TKL layout, RGB backlit, blue switches, aluminium frame.", tags: ["Electronics", "Accessories"] },
  { id: 3, name: "Running Shoes", brand: "SwiftStep", price: 1899, originalPrice: 2799, rating: 4.3, reviews: 2341, badge: "New Arrival", color: "#10b981", emoji: "👟", desc: "Lightweight mesh upper, responsive cushioning, anti-slip sole.", tags: ["Footwear", "Sports"] },
  { id: 4, name: "Smart Watch", brand: "ChronoTech", price: 5999, originalPrice: 8999, rating: 4.6, reviews: 654, badge: "Hot Deal", color: "#f59e0b", emoji: "⌚", desc: "AMOLED display, SpO2 monitor, 7-day battery, water resistant.", tags: ["Electronics", "Wearables"] },
  { id: 5, name: "Backpack 30L", brand: "TrailMax", price: 1299, originalPrice: 1999, rating: 4.2, reviews: 3102, badge: "Top Pick", color: "#ec4899", emoji: "🎒", desc: "Laptop compartment 15.6in, USB charging port, waterproof nylon.", tags: ["Bags", "Travel"] },
  { id: 6, name: "Desk Lamp LED", brand: "LumiDesk", price: 899, originalPrice: 1399, rating: 4.4, reviews: 987, badge: "Value Buy", color: "#8b5cf6", emoji: "🪔", desc: "5 colour temps, touch dimmer, USB-A charging port, foldable arm.", tags: ["Home", "Electronics"] },
];

const CATEGORIES = ["All", "Electronics", "Footwear", "Sports", "Bags", "Travel", "Home", "Accessories", "Wearables", "Audio"];

// ─────────────────────────────────────────────
// 3. STAR RATING COMPONENT
// ─────────────────────────────────────────────
function Stars({ rating }) {
  return (
    <span style={{ color: "#f59e0b", fontSize: 13, letterSpacing: 1 }}>
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
      <span style={{ color: "#94a3b8", fontSize: 12, marginLeft: 4 }}>{rating}</span>
    </span>
  );
}

// ─────────────────────────────────────────────
// 4. PRODUCT CARD COMPONENT
// ─────────────────────────────────────────────
function ProductCard({ product }) {
  const { dispatch } = useCart();
  const [added, setAdded] = useState(false);
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  function handleAdd() {
    dispatch({ type: "ADD", item: product });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div style={{
      background: "#1e293b", borderRadius: 16, overflow: "hidden",
      border: "1px solid #334155", transition: "transform 0.2s, box-shadow 0.2s",
      cursor: "default",
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 32px ${product.color}33`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
    >
      {/* Product image area */}
      <div style={{ background: `linear-gradient(135deg, ${product.color}22, ${product.color}44)`, height: 160, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
        <span style={{ fontSize: 64 }}>{product.emoji}</span>
        <span style={{ position: "absolute", top: 12, left: 12, background: product.color, color: "#fff", fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20 }}>{product.badge}</span>
        <span style={{ position: "absolute", top: 12, right: 12, background: "#ef4444", color: "#fff", fontSize: 11, fontWeight: 700, padding: "3px 8px", borderRadius: 20 }}>{discount}% OFF</span>
      </div>

      {/* Product info */}
      <div style={{ padding: "16px 16px 12px" }}>
        <p style={{ color: "#64748b", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, margin: "0 0 4px" }}>{product.brand}</p>
        <h3 style={{ color: "#f1f5f9", fontSize: 15, fontWeight: 700, margin: "0 0 6px", lineHeight: 1.3 }}>{product.name}</h3>
        <p style={{ color: "#94a3b8", fontSize: 12, margin: "0 0 8px", lineHeight: 1.5 }}>{product.desc}</p>

        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
          <Stars rating={product.rating} />
          <span style={{ color: "#64748b", fontSize: 11 }}>({product.reviews.toLocaleString()})</span>
        </div>

        <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 14 }}>
          <span style={{ color: "#f1f5f9", fontSize: 20, fontWeight: 800 }}>₹{product.price.toLocaleString()}</span>
          <span style={{ color: "#475569", fontSize: 13, textDecoration: "line-through" }}>₹{product.originalPrice.toLocaleString()}</span>
        </div>

        <button onClick={handleAdd} style={{
          width: "100%", padding: "10px 0", borderRadius: 10, border: "none", cursor: "pointer",
          background: added ? "#10b981" : product.color,
          color: "#fff", fontWeight: 700, fontSize: 13,
          transition: "background 0.3s",
        }}>
          {added ? "✓ Added to Cart!" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 5. CART SIDEBAR COMPONENT
// ─────────────────────────────────────────────
function CartSidebar({ onClose }) {
  const { cart, dispatch } = useCart();
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex" }}>
      {/* Overlay */}
      <div onClick={onClose} style={{ flex: 1, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }} />

      {/* Panel */}
      <div style={{ width: 360, background: "#0f172a", borderLeft: "1px solid #1e293b", display: "flex", flexDirection: "column", height: "100vh", overflowY: "auto" }}>
        <div style={{ padding: "20px 20px 16px", borderBottom: "1px solid #1e293b", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ color: "#f1f5f9", fontSize: 18, fontWeight: 800, margin: 0 }}>🛒 Cart ({cart.reduce((s, i) => s + i.qty, 0)})</h2>
          <button onClick={onClose} style={{ background: "#1e293b", border: "none", color: "#94a3b8", fontSize: 18, borderRadius: 8, padding: "4px 10px", cursor: "pointer" }}>✕</button>
        </div>

        {cart.length === 0 ? (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#475569", gap: 8 }}>
            <span style={{ fontSize: 48 }}>🛒</span>
            <p style={{ margin: 0, fontSize: 15 }}>Your cart is empty</p>
          </div>
        ) : (
          <>
            <div style={{ flex: 1, padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
              {cart.map(item => (
                <div key={item.id} style={{ background: "#1e293b", borderRadius: 12, padding: 14, display: "flex", gap: 12, alignItems: "center" }}>
                  <span style={{ fontSize: 32 }}>{item.emoji}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ color: "#f1f5f9", fontSize: 13, fontWeight: 700, margin: "0 0 2px" }}>{item.name}</p>
                    <p style={{ color: "#6366f1", fontSize: 13, fontWeight: 700, margin: 0 }}>₹{(item.price * item.qty).toLocaleString()}</p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <button onClick={() => dispatch({ type: "DEC", id: item.id })} style={{ background: "#334155", border: "none", color: "#f1f5f9", width: 28, height: 28, borderRadius: 6, cursor: "pointer", fontSize: 16 }}>−</button>
                    <span style={{ color: "#f1f5f9", fontWeight: 700, minWidth: 20, textAlign: "center" }}>{item.qty}</span>
                    <button onClick={() => dispatch({ type: "INC", id: item.id })} style={{ background: "#334155", border: "none", color: "#f1f5f9", width: 28, height: 28, borderRadius: 6, cursor: "pointer", fontSize: 16 }}>+</button>
                    <button onClick={() => dispatch({ type: "REMOVE", id: item.id })} style={{ background: "#450a0a", border: "none", color: "#ef4444", width: 28, height: 28, borderRadius: 6, cursor: "pointer", fontSize: 14 }}>🗑</button>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ padding: 20, borderTop: "1px solid #1e293b" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                <span style={{ color: "#94a3b8", fontSize: 14 }}>Total</span>
                <span style={{ color: "#f1f5f9", fontSize: 20, fontWeight: 800 }}>₹{total.toLocaleString()}</span>
              </div>
              <button style={{ width: "100%", padding: "14px 0", background: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "#fff", border: "none", borderRadius: 12, fontWeight: 800, fontSize: 15, cursor: "pointer", letterSpacing: 0.5 }}>
                Proceed to Checkout →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 6. NAVBAR COMPONENT
// ─────────────────────────────────────────────
function Navbar({ onCartOpen }) {
  const { cart } = useCart();
  const count = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <nav style={{ background: "#0f172a", borderBottom: "1px solid #1e293b", padding: "0 24px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 22 }}>🛍️</span>
        <span style={{ color: "#f1f5f9", fontSize: 20, fontWeight: 900, letterSpacing: -0.5 }}>ShopReact</span>
        <span style={{ background: "#6366f1", color: "#fff", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20, marginLeft: 4 }}>DEMO</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <span style={{ color: "#64748b", fontSize: 13 }}>Built with React + Hooks</span>
        <button onClick={onCartOpen} style={{ position: "relative", background: "#1e293b", border: "1px solid #334155", color: "#f1f5f9", padding: "8px 16px", borderRadius: 10, cursor: "pointer", fontSize: 14, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
          🛒 Cart
          {count > 0 && <span style={{ position: "absolute", top: -6, right: -6, background: "#ef4444", color: "#fff", fontSize: 10, fontWeight: 800, width: 18, height: 18, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>{count}</span>}
        </button>
      </div>
    </nav>
  );
}

// ─────────────────────────────────────────────
// 7. MAIN APP COMPONENT
// ─────────────────────────────────────────────
export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [cartOpen, setCartOpen] = useState(false);

  // Filter logic
  let filtered = PRODUCTS.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "All" || p.tags.includes(category);
    return matchSearch && matchCat;
  });

  // Sort logic
  if (sort === "priceLow")  filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === "priceHigh") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sort === "rating")    filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <CartProvider>
      <AppInner
        search={search} setSearch={setSearch}
        category={category} setCategory={setCategory}
        sort={sort} setSort={setSort}
        filtered={filtered}
        cartOpen={cartOpen} setCartOpen={setCartOpen}
      />
    </CartProvider>
  );
}

// Inner component so useCart() works (inside CartProvider)
function AppInner({ search, setSearch, category, setCategory, sort, setSort, filtered, cartOpen, setCartOpen }) {
  const { cart } = useCart();

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar onCartOpen={() => setCartOpen(true)} />

      {/* Hero Banner */}
      <div style={{ background: "linear-gradient(135deg, #1e1b4b 0%, #0f172a 60%)", borderBottom: "1px solid #1e293b", padding: "40px 24px 32px", textAlign: "center" }}>
        <h1 style={{ color: "#f1f5f9", fontSize: 32, fontWeight: 900, margin: "0 0 8px", letterSpacing: -1 }}>
          🛍️ ShopReact Store
        </h1>
        <p style={{ color: "#94a3b8", fontSize: 15, margin: "0 0 24px" }}>
          A complete React e-commerce project — built with useState, useReducer, useContext, props & components
        </p>

        {/* Search bar */}
        <div style={{ maxWidth: 480, margin: "0 auto", position: "relative" }}>
          <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16 }}>🔍</span>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products..."
            style={{ width: "100%", padding: "12px 16px 12px 42px", background: "#1e293b", border: "1px solid #334155", borderRadius: 12, color: "#f1f5f9", fontSize: 14, outline: "none", boxSizing: "border-box" }}
          />
        </div>
      </div>

      {/* Filters row */}
      <div style={{ padding: "16px 24px", borderBottom: "1px solid #1e293b", display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", background: "#0f172a" }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", flex: 1 }}>
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setCategory(cat)} style={{
              padding: "6px 14px", borderRadius: 20, border: "1px solid",
              borderColor: category === cat ? "#6366f1" : "#334155",
              background: category === cat ? "#6366f1" : "transparent",
              color: category === cat ? "#fff" : "#94a3b8",
              fontSize: 12, fontWeight: 600, cursor: "pointer", transition: "all 0.15s",
            }}>{cat}</button>
          ))}
        </div>
        <select value={sort} onChange={e => setSort(e.target.value)} style={{ padding: "7px 12px", background: "#1e293b", border: "1px solid #334155", borderRadius: 8, color: "#f1f5f9", fontSize: 13, cursor: "pointer" }}>
          <option value="default">Sort: Default</option>
          <option value="priceLow">Price: Low to High</option>
          <option value="priceHigh">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* Results count */}
      <div style={{ padding: "12px 24px 0", color: "#64748b", fontSize: 13 }}>
        Showing {filtered.length} product{filtered.length !== 1 ? "s" : ""}
        {search && <span> for "<span style={{ color: "#6366f1" }}>{search}</span>"</span>}
      </div>

      {/* Product grid */}
      <div style={{ padding: "16px 24px 40px", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20, maxWidth: 1200, margin: "0 auto" }}>
        {filtered.length > 0
          ? filtered.map(p => <ProductCard key={p.id} product={p} />)
          : <div style={{ gridColumn: "1/-1", textAlign: "center", padding: 60, color: "#475569" }}>
              <span style={{ fontSize: 48, display: "block", marginBottom: 12 }}>😕</span>
              <p style={{ fontSize: 16 }}>No products found. Try a different search.</p>
            </div>
        }
      </div>

      {/* Cart Sidebar */}
      {cartOpen && <CartSidebar onClose={() => setCartOpen(false)} />}

      {/* Footer */}
      <div style={{ borderTop: "1px solid #1e293b", padding: "20px 24px", textAlign: "center", color: "#334155", fontSize: 12 }}>
        Built with React · useState · useReducer · useContext · createContext · Components · Props · Array methods
      </div>
    </div>
  );
}
