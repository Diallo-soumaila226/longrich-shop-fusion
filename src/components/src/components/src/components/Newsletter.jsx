
import React, { useState } from 'react';
import { Mail, Send, CheckCircle } from 'lucide-react';

export default function Newsletter({ onSubscribe }) {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!email.trim()) {
      setMessage('Veuillez entrer votre adresse e-mail.');
      return;
    }

    try {
      if (onSubscribe) {
        await onSubscribe(email.trim());
      } else {
        setMessage('La newsletter doit encore être connectée.');
        return;
      }

      setMessage('Merci ! Votre inscription est enregistrée.');
      setEmail('');
    } catch {
      setMessage('Une erreur est survenue. Réessayez.');
    }
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-content">
        <Mail size={35} />

        <h2>Restez informé avec Longrich Shop</h2>

        <p>
          Recevez nos nouveautés, conseils et offres spéciales.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Votre adresse e-mail"
            required
          />

          <button type="submit">
            <Send size={18} />
            S'inscrire
          </button>
        </form>

        {message && (
          <p role="status">
            {message}
          </p>
        )}
      </div>
    </section>
  );
}
