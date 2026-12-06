
import React from 'react';
import {
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  X,
  MessageCircle
} from 'lucide-react';

export default function CartDrawer({
  cart = [],
  onClose,
  onAdd,
  onRemove,
  onDelete,
  whatsappNumber = '22670713314'
}) {
  const total = cart.reduce(
    (sum, item) =>
      sum + (Number(item.price) || 0) * (Number(item.quantity) || 1),
    0
  );

  const money = (value) =>
    new Intl.NumberFormat('fr-FR').format(value) + ' FCFA';

  const orderMessage = encodeURIComponent(
    'Bonjour Longrich Shop, je souhaite commander :\n' +
    cart.map(item =>
      `${item.name || item.title} x ${item.quantity || 1}`
    ).join('\n') +
    `\nTotal : ${money(total)}`
  );

  const whatsapp = whatsappNumber.replace(/\D/g, '');

  return (
    <div className="cart-drawer-overlay">
      <aside className="cart-drawer">
        <header className="cart-drawer-header">
          <h2>
            <ShoppingCart size={22} />
            Mon panier
          </h2>
          <button onClick={onClose} aria-label="Fermer">
            <X />
          </button>
        </header>

        <div className="cart-drawer-items">
          {cart.length === 0 ? (
            <p>Votre panier est vide.</p>
          ) : (
            cart.map((item) => (
              <div
                className="cart-drawer-item"
                key={item.id}
              >
                <div>
                  <h3>{item.name || item.title}</h3>
                  <strong>{money(item.price || 0)}</strong>
                </div>

                <div className="cart-item-actions">
                  <button onClick={() => onRemove?.(item)}>
                    <Minus size={16} />
                  </button>

                  <span>{item.quantity || 1}</span>

                  <button onClick={() => onAdd?.(item)}>
                    <Plus size={16} />
                  </button>

                  <button
                    onClick={() => onDelete?.(item)}
                    aria-label="Supprimer"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <footer className="cart-drawer-footer">
          <div className="cart-total">
            <span>Total</span>
            <strong>{money(total)}</strong>
          </div>

          <a
            href={`https://wa.me/${whatsapp}?text=${orderMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="cart-checkout-button"
            aria-disabled={cart.length === 0}
            onClick={(event) => {
              if (cart.length === 0) event.preventDefault();
            }}
          >
            <MessageCircle size={19} />
            Commander sur WhatsApp
          </a>
        </footer>
      </aside>
    </div>
  );
}
