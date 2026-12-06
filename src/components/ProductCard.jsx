
import React from 'react';
import { ShoppingCart, Leaf } from 'lucide-react';

export default function ProductCard({
  product,
  onAddToCart,
}) {
  if (!product) return null;

  const {
    id,
    name,
    title,
    image,
    price,
    description,
    category,
  } = product;

  const productName = name || title || 'Produit Longrich';

  const formattedPrice = new Intl.NumberFormat('fr-FR', {
    maximumFractionDigits: 0,
  }).format(Number(price) || 0);

  return (
    <article className="product-card">
      <div className="product-card-image">
        {image ? (
          <img
            src={image}
            alt={productName}
            loading="lazy"
          />
        ) : (
          <div className="product-card-placeholder">
            <Leaf size={42} />
          </div>
        )}

        {category && (
          <span className="product-card-category">
            {category}
          </span>
        )}
      </div>

      <div className="product-card-content">
        <h3>{productName}</h3>

        {description && (
          <p>{description}</p>
        )}

        <div className="product-card-footer">
          <strong>
            {formattedPrice} FCFA
          </strong>

          <button
            type="button"
            onClick={() => onAddToCart?.(product)}
            aria-label={`Ajouter ${productName} au panier`}
          >
            <ShoppingCart size={18} />
            Ajouter
          </button>
        </div>
      </div>
    </article>
  );
}
