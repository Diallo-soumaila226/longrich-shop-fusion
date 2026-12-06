
import React from 'react';
import { Leaf, ChevronRight } from 'lucide-react';

export default function CategoryCard({
  category,
  onClick,
}) {
  if (!category) return null;

  const name = category.name || category.title || 'Catégorie';

  return (
    <button
      type="button"
      className="category-card"
      onClick={() => onClick?.(category)}
    >
      <div className="category-card-image">
        {category.image ? (
          <img
            src={category.image}
            alt={name}
            loading="lazy"
          />
        ) : (
          <Leaf size={32} />
        )}
      </div>

      <div className="category-card-info">
        <h3>{name}</h3>
        {category.description && (
          <p>{category.description}</p>
        )}
      </div>

      <ChevronRight size={20} />
    </button>
  );
}
