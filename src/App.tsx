
import React, { useMemo, useState } from "react";
import "./index.css";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  tag?: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "Classic Linen Shirt",
    category: "Men",
    price: 1499,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700",
    tag: "BESTSELLER"
  },
  {
    id: 2,
    name: "Elegant Summer Dress",
    category: "Women",
    price: 2199,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=700",
    tag: "NEW"
  },
  {
    id: 3,
    name: "Denim Everyday Jacket",
    category: "Men",
    price: 2799,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700"
  },
  {
    id: 4,
    name: "Minimal Leather Bag",
    category: "Accessories",
    price: 1899,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700"
  },
  {
    id: 5,
    name: "Casual Cotton Top",
    category: "Women",
    price: 1199,
    image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=700"
  },
  {
    id: 6,
    name: "Urban Classic Sneakers",
    category: "Accessories",
    price: 2499,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
  },
  {
    id: 7,
    name: "Relaxed Fit T-Shirt",
    category: "Men",
    price: 999,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700"
  },
  {
    id: 8,
    name: "Floral Midi Outfit",
    category: "Women",
    price: 1999,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700"
  }
];

type CartItem = {
  id: number;
  quantity: number;
};

export default function App() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = products.filter(product =>
      (category === "All" || product.category === category) &&
      product.name.toLowerCase().includes(search.toLowerCase())
    );

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [category, search, sort]);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  const cartTotal = cart.reduce((total, item) => {
    const product = products.find(p => p.id === item.id);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);

  const addToCart = (id: number) => {
    setCart(old => {
      const existing = old.find(item => item.id === id);

      if (existing) {
        return old.map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...old, { id, quantity: 1 }];
    });

    setCartOpen(true);
  };

  const updateQuantity = (id: number, amount: number) => {
    setCart(old =>
      old.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + amount }
          : item
      ).filter(item => item.quantity > 0)
    );
  };

  const toggleWishlist = (id: number) => {
    setWishlist(old =>
      old.includes(id)
        ? old.filter(item => item !== id)
        : [...old, id]
    );
  };

  const formatPrice = (price: number) =>
    "₹" + price.toLocaleString("en-IN");

  return (
    <div className="app">

      <div className="announcement">
        FREE SHIPPING ON ORDERS ABOVE ₹1999
      </div>

      <header className="header">
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <a className="logo" href="#home">StyleRack<span>.</span></a>

        <nav className={menuOpen ? "navigation show" : "navigation"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#collection" onClick={() => {
            setCategory("Men");
            setMenuOpen(false);
          }}>Men</a>
          <a href="#collection" onClick={() => {
            setCategory("Women");
            setMenuOpen(false);
          }}>Women</a>
          <a href="#collection" onClick={() => {
            setCategory("Accessories");
            setMenuOpen(false);
          }}>Accessories</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        </nav>

        <div className="header-actions">
          <a href="#collection" aria-label="Search">⌕</a>
          <a href="#wishlist" aria-label="Wishlist">♡</a>
          <button onClick={() => setCartOpen(true)}>
            Bag ({cartCount})
          </button>
        </div>
      </header>

      <main>

        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">THE NEW SEASON COLLECTION</p>
            <h1>Style is a way<br />to say who you are.</h1>
            <p className="hero-description">
              Discover timeless pieces and everyday essentials
              designed to express your individuality.
            </p>
            <a href="#collection" className="primary-btn">
              SHOP COLLECTION →
            </a>
          </div>
          <div className="hero-label">STYLE YOUR EVERYDAY.</div>
        </section>

        <section className="categories-section">
          <div className="section-heading">
            <p className="eyebrow">EXPLORE YOUR STYLE</p>
            <h2>Shop by Category</h2>
          </div>

          <div className="category-grid">
            <a href="#collection" onClick={() => setCategory("Men")}
              className="category-card men-card">
              <span>01 / MEN</span>
              <h3>Everyday<br />Essentials</h3>
              <p>EXPLORE →</p>
            </a>

            <a href="#collection" onClick={() => setCategory("Women")}
              className="category-card women-card">
              <span>02 / WOMEN</span>
              <h3>Modern<br />Elegance</h3>
              <p>EXPLORE →</p>
            </a>

            <a href="#collection" onClick={() => setCategory("Accessories")}
              className="category-card accessories-card">
              <span>03 / ACCESSORIES</span>
              <h3>The Final<br />Touch</h3>
              <p>EXPLORE →</p>
            </a>
          </div>
        </section>

        <section className="collection-section" id="collection">
          <div className="collection-heading">
            <div>
              <p className="eyebrow">CURATED FOR YOU</p>
              <h2>Discover Our Collection</h2>
              <p className="muted">
                Thoughtful designs. Timeless style.
              </p>
            </div>

            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>

          <div className="shop-controls">
            <div className="filter-list">
              {["All", "Men", "Women", "Accessories"].map(item => (
                <button
                  key={item}
                  className={category === item ? "filter active" : "filter"}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <input
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="product-grid">
            {filteredProducts.map(product => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />

                  {product.tag && (
                    <span className="product-tag">{product.tag}</span>
                  )}

                  <button
                    className="wishlist-btn"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                  >
                    {wishlist.includes(product.id) ? "♥" : "♡"}
                  </button>

                  <button
                    className="quick-add"
                    onClick={() => addToCart(product.id)}
                  >
                    ADD TO BAG +
                  </button>
                </div>

                <div className="product-info">
                  <p className="product-category">{product.category}</p>
                  <h3>{product.name}</h3>
                  <p className="product-price">
                    {formatPrice(product.price)}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="empty-results">
              <h3>No products found</h3>
              <p>Try another search or category.</p>
              <button onClick={() => {
                setSearch("");
                setCategory("All");
              }}>CLEAR FILTERS</button>
            </div>
          )}
        </section>

        <section className="editorial">
          <div className="editorial-content">
            <p className="eyebrow">LESS, BUT BETTER.</p>
            <h2>Fashion that<br />feels like you.</h2>
            <p>
              We believe personal style is more than what you wear.
              It is how you express yourself every day.
            </p>
            <a href="#collection">DISCOVER MORE →</a>
          </div>
        </section>

        <section className="wishlist-section" id="wishlist">
          <div className="section-heading">
            <p className="eyebrow">YOUR PERSONAL COLLECTION</p>
            <h2>Saved Favourites ♡</h2>
          </div>

          {wishlist.length === 0 ? (
            <p className="muted center">
              Your wishlist is waiting for something special.
            </p>
          ) : (
            <div className="wishlist-list">
              {products.filter(p => wishlist.includes(p.id)).map(p => (
                <div className="wishlist-row" key={p.id}>
                  <img src={p.image} alt={p.name} />
                  <div>
                    <h3>{p.name}</h3>
                    <p>{formatPrice(p.price)}</p>
                  </div>
                  <button onClick={() => addToCart(p.id)}>
                    ADD TO BAG
                  </button>
                  <button onClick={() => toggleWishlist(p.id)}>
                    REMOVE
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="newsletter">
          <p className="eyebrow">STAY IN STYLE</p>
          <h2>A little more style in your inbox.</h2>
          <p>Discover new arrivals and the latest collections.</p>
          <form onSubmit={e => {
            e.preventDefault();
            alert("Thank you for subscribing!");
          }}>
            <input type="email" placeholder="Enter your email address" required />
            <button type="submit">SUBSCRIBE →</button>
          </form>
        </section>

      </main>

      <footer id="about">
        <div className="footer-main">
          <div>
            <a className="footer-logo" href="#home">StyleRack.</a>
            <p>Wear your story. Own your style.</p>
          </div>

          <div>
            <h4>SHOP</h4>
            <a href="#collection">All Products</a>
            <a href="#collection" onClick={() => setCategory("Men")}>Men</a>
            <a href="#collection" onClick={() => setCategory("Women")}>Women</a>
            <a href="#collection" onClick={() => setCategory("Accessories")}>Accessories</a>
          </div>

          <div>
            <h4>HELP</h4>
            <a href="#about">Contact Us</a>
            <a href="#about">Shipping Information</a>
            <a href="#about">Returns</a>
          </div>

          <div>
            <h4>FOLLOW US</h4>
            <a href="#about">Instagram</a>
            <a href="#about">Pinterest</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 StyleRack. All rights reserved.</p>
          <p>Designed with style.</p>
        </div>
      </footer>

      {cartOpen && (
        <div className="cart-overlay" onClick={() => setCartOpen(false)}>
          <aside className="cart-drawer" onClick={e => e.stopPropagation()}>
            <div className="cart-header">
              <h2>Your Shopping Bag ({cartCount})</h2>
              <button onClick={() => setCartOpen(false)}>✕</button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <p>Your bag is currently empty.</p>
                <button onClick={() => setCartOpen(false)}>
                  CONTINUE SHOPPING
                </button>
              </div>
            ) : (
              <>
                <div className="cart-products">
                  {cart.map(item => {
                    const product = products.find(p => p.id === item.id)!;

                    return (
                      <div className="cart-product" key={item.id}>
                        <img src={product.image} alt={product.name} />
                        <div className="cart-product-info">
                          <h3>{product.name}</h3>
                          <p>{formatPrice(product.price)}</p>
                          <div className="quantity-controls">
                            <button onClick={() => updateQuantity(item.id, -1)}>−</button>
                            <span>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                          </div>
                          <button
                            className="remove-btn"
                            onClick={() => updateQuantity(item.id, -item.quantity)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="cart-footer">
                  <div className="total-row">
                    <span>Subtotal</span>
                    <strong>{formatPrice(cartTotal)}</strong>
                  </div>
                  <p>Shipping calculated at checkout.</p>
                  <button
                    className="checkout-btn"
                    onClick={() => alert("Checkout demo. Payment integration is not connected yet.")}
                  >
                    PROCEED TO CHECKOUT →
                  </button>
                  <button
                    className="clear-cart"
                    onClick={() => setCart([])}
                  >
                    CLEAR BAG
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

    </div>
  );
}
