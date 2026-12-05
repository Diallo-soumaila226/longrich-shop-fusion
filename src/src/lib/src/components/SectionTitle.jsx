
import React from 'react';

export default function SectionTitle({
  eyebrow = '',
  title,
  subtitle = '',
  align = 'left',
  className = '',
  action = null,
}) {
  return (
    <div
      className={`section-title section-title--${align} ${className}`}
    >
      <div className="section-title__content">
        {eyebrow && (
          <span className="section-title__eyebrow">
            {eyebrow}
          </span>
        )}

        <h2 className="section-title__heading">
          {title}
        </h2>

        {subtitle && (
          <p className="section-title__subtitle">
            {subtitle}
          </p>
        )}
      </div>

      {action && (
        <div className="section-title__action">
          {action}
        </div>
      )}
    </div>
  );
}
