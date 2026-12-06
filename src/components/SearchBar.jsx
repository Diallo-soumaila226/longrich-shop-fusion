
import React from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({
  value = '',
  onChange,
  placeholder = 'Rechercher un produit Longrich...'
}) {
  return (
    <div className="search-bar">
      <Search size={21} className="search-bar-icon" />

      <input
        type="search"
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        placeholder={placeholder}
        aria-label="Rechercher un produit"
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange?.('')}
          aria-label="Effacer la recherche"
        >
          <X size={19} />
        </button>
      )}
    </div>
  );
}
