import React, { useEffect, useMemo, useState } from 'react';
import {
  ShoppingCart, Search, Plus, Minus, Trash2,
  MessageCircle, Truck, Leaf, X, LayoutGrid, ShieldCheck
} from 'lucide-react';

import { categories } from './data/categories.js';
import { products as localProducts } from './data/products.js';
import { listProducts, submitOrder, supabaseReady } from './lib/supabase';
import AdminDashboard from './admin/AdminDashboard.jsx';

const WHATSAPP = (
  import.meta.env.VITE_WHATSAPP_NUMBER || '22670713314'
).replace(/\D/g, '');

const money = value =>
  new Intl.NumberFormat('fr-FR').format(value || 0) + ' FCFA';

export default function App() {
  const [products, setProducts] = useState(localProducts);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [drawer, setDrawer] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    address: ''
  });

  useEffect(() => {
    if (!supabaseReady) return;

    listProducts()
      .then(data => setProducts(data))
      .catch(error => setMessage(error.message));
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory =
        category === 'all' || product.category === category;

      const matchesSearch = (
        product.name + ' ' + (product.description || '')
      ).toLowerCase().includes(search.toLowerCase());

      return product.active !== false &&
        matchesCategory &&
        matchesSearch;
    });
  }, [products, category, search]);

  const totalItems = cart.reduce(
    (sum, item) => sum + item.qty, 0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty, 0
  );

  function addToCart(product) {
    setCart(current => {
      const found = current.find(item => item.id === product.id);

      if (found) {
        return current.map(item =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [...current, {
        id: product.id,
        name: product.name,
        price: Number(product.price),
        image: product.image_url || product.image || '',
        qty: 1
      }];
    });

    setDrawer(true);
  }

  function updateQuantity(id, amount) {
    setCart(current =>
      current
        .map(item =>
          item.id === id
            ? { ...item, qty: item.qty + amount }
            : item
        )
        .filter(item => item.qty > 0)
    );
  }

  function removeFromCart(id) {
    setCart(current => current.filter(item => item.id !== id));
  }

  async function sendOrder(event) {
    event.preventDefault();

    if (!cart.length) {
      setMessage('Votre panier est vide.');
      return;
    }

    setLoading(true);
    setMessage('');

    const orderItems = cart.map(item => ({
      product_id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.qty
    }));

    try {
      const result = await submitOrder({
        customer,
        items: orderItems,
        total
      });

      let text = 'Bonjour Longrich Shop ! Je souhaite commander :\n\n';

      text += orderItems.map(item =>
        `- ${item.name} x${item.quantity} : ${money(item.price * item.quantity)}`
      ).join('\n');

      text += `\n\nTotal : ${money(total)}`;
      text += `\nNom : ${customer.name}`;
      text += `\nTéléphone : ${customer.phone}`;
      text += `\nAdresse de livraison : ${customer.address}`;

      if (result.saved) {
        text += `\nRéférence de commande : ${result.id}`;
      }

      const whatsappUrl =
        `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

      window.location.href = whatsappUrl;

    } catch (error) {
      setMessage(
        `Impossible d'enregistrer la commande : ${error.message}`
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="site-shell">

      <div className="announcement">
        <Truck size={16} />
        Commandez facilement et organisez votre livraison.
      </div>

      <header className="header">
        <a href="#" className="brand">
          <span className="brand-icon"><Leaf /></span>
          <span>LONGRICH SHOP</span>
        </a>

        <label className="searchbar">
          <Search size={18} />
          <input
            type="search"
            placeholder="Rechercher un produit..."
            value={search}
            onChange={event => setSearch(event.target.value)}
          />
        </label>

        <div className="header-actions">
          <button
            className="cart-button"
            onClick={() => setDrawer(true)}
          >
            <ShoppingCart />
            Panier ({totalItems})
          </button>

          <button
            className="menu-toggle"
            onClick={() => setAdminOpen(!adminOpen)}
            aria-label="Espace administrateur"
          >
            <ShieldCheck />
          </button>
        </div>
      </header>

      <nav className="nav">
        <a href="#accueil">Accueil</a>
        <a href="#catalogue">Catalogue</a>
        <a href="#livraison">Livraison</a>
        <a href="#contact">Contact</a>
      </nav>

      <main>
        {adminOpen ? (
          <AdminDashboard />
        ) : (
          <>
            <section className="hero" id="accueil">
              <div className="hero-copy">
                <span className="eyebrow">
                  BIENVENUE CHEZ LONGRICH SHOP
                </span>

                <h1>Votre bien-être, notre priorité.</h1>

                <p>
                  Découvrez notre sélection de produits
                  et commandez simplement depuis votre téléphone.
                </p>

                <a href="#catalogue" className="checkout-button">
                  Découvrir les produits
                </a>
              </div>

              <div className="hero-visual">
                <Leaf size={90} />
                <span>LONGRICH SHOP</span>
              </div>
            </section>

            <section className="service-strip" id="livraison">
              <div><Truck /> Commande avec livraison</div>
              <div><MessageCircle /> Assistance WhatsApp</div>
              <div><ShieldCheck /> Suivi de commande</div>
            </section>

            <section className="catalog-section" id="catalogue">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">NOTRE SÉLECTION</span>
                  <h2>Nos produits</h2>
                </div>

                <span>{filteredProducts.length} produits</span>
              </div>

              <div className="category-row">
                {categories.map(item => (
                  <button
                    key={item.id}
                    className={
                      category === item.id
                        ? 'category active'
                        : 'category'
                    }
                    onClick={() => setCategory(item.id)}
                  >
                    {item.id === 'all' && <LayoutGrid size={16} />}
                    {item.name}
                  </button>
                ))}
              </div>

              {message && <p className="notice">{message}</p>}

              {filteredProducts.length === 0 ? (
                <p className="empty-products">
                  Aucun produit trouvé.
                </p>
              ) : (
                <div className="product-grid">
                  {filteredProducts.map(product => (
                    <article className="product-card" key={product.id}>
                      <div className="product-photo">
                        {(product.image_url || product.image) ? (
                          <img
                            src={product.image_url || product.image}
                            alt={product.name}
                            className="product-image"
                          />
                        ) : (
                          <div className="product-placeholder">
                            <Leaf size={42} />
                          </div>
                        )}
                      </div>

                      <div className="product-info">
                        <span className="product-category">
                          {categories.find(
                            item => item.id === product.category
                          )?.name || 'Longrich'}
                        </span>

                        <h3>{product.name}</h3>
                        <p>{product.description}</p>

                        <div className="product-bottom">
                          <strong>{money(product.price)}</strong>

                          <button
                            onClick={() => addToCart(product)}
                            aria-label={`Ajouter ${product.name} au panier`}
                          >
                            <Plus size={19} />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>

      {!adminOpen && (
        <footer className="footer" id="contact">
          <h2>LONGRICH SHOP</h2>
          <p>Merci de votre confiance.</p>

          <a
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} />
            Nous contacter sur WhatsApp
          </a>
        </footer>
      )}

      {drawer && (
        <div
          className="drawer-backdrop"
          onClick={() => setDrawer(false)}
        >
          <aside
            className="cart-drawer"
            onClick={event => event.stopPropagation()}
          >
            <div className="drawer-heading">
              <h2>Votre panier ({totalItems})</h2>

              <button onClick={() => setDrawer(false)}>
                <X />
              </button>
            </div>

            <div className="cart-lines">
              {cart.length === 0 ? (
                <p>Votre panier est vide.</p>
              ) : (
                cart.map(item => (
                  <div className="cart-line" key={item.id}>
                    <div>
                      <strong>{item.name}</strong>
                      <p>{money(item.price)}</p>

                      <div className="quantity">
                        <button onClick={() => updateQuantity(item.id, -1)}>
                          <Minus size={15} />
                        </button>

                        <span>{item.qty}</span>

                        <button onClick={() => updateQuantity(item.id, 1)}>
                          <Plus size={15} />
                        </button>

                        <button onClick={() => removeFromCart(item.id)}>
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>

                    <strong>{money(item.price * item.qty)}</strong>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <form className="checkout" onSubmit={sendOrder}>
                <h3>Informations de livraison</h3>

                <input
                  placeholder="Votre nom complet"
                  value={customer.name}
                  onChange={event => setCustomer({
                    ...customer,
                    name: event.target.value
                  })}
                  required
                />

                <input
                  type="tel"
                  placeholder="Votre numéro de téléphone"
                  value={customer.phone}
                  onChange={event => setCustomer({
                    ...customer,
                    phone: event.target.value
                  })}
                  required
                />

                <textarea
                  placeholder="Votre adresse de livraison"
                  value={customer.address}
                  onChange={event => setCustomer({
                    ...customer,
                    address: event.target.value
                  })}
                  required
                />

                <div className="checkout-total">
                  <span>Total</span>
                  <strong>{money(total)}</strong>
                </div>

                <button
                  type="submit"
                  className="checkout-button"
                  disabled={loading}
                >
                  {loading
                    ? 'Préparation...'
                    : 'Commander sur WhatsApp'}
                </button>
              </form>
            )}
          </aside>
        </div>
      )}

    </div>
  );
    }
