import { LONGRICH_CONFIG, formatPrice, getWhatsAppUrl } from "./longrichConfig.js";

/**
 * Prépare une commande WhatsApp depuis le panier.
 * customer: { name, phone, address }
 * items: [{ id, name, price, quantity }]
 */
export function buildOrderMessage({ customer, items, total, reference } = {}) {
  if (!customer?.name?.trim()) throw new Error("Veuillez saisir votre nom.");
  if (!customer?.phone?.trim()) throw new Error("Veuillez saisir votre numéro de téléphone.");
  if (!customer?.address?.trim()) throw new Error("Veuillez saisir votre adresse de livraison.");
  if (!Array.isArray(items) || items.length === 0) throw new Error("Votre panier est vide.");

  const cleanItems = items.map((item) => {
    const quantity = Math.max(1, Math.floor(Number(item.quantity) || 1));
    const price = Number(item.price);
    if (!item.name || !Number.isFinite(price) || price < 0) {
      throw new Error("Un produit du panier contient des informations invalides.");
    }
    return { name: String(item.name), quantity, price };
  });

  const computedTotal = cleanItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const safeTotal = Number.isFinite(Number(total)) ? Number(total) : computedTotal;

  const lines = cleanItems.map((item) =>
    `• ${item.name} × ${item.quantity} — ${formatPrice(item.price * item.quantity)}`
  );

  return [
    `Bonjour ${LONGRICH_CONFIG.shopName}, je souhaite passer cette commande :`,
    "",
    ...lines,
    "",
    `Total annoncé : ${formatPrice(safeTotal)}`,
    reference ? `Référence : ${reference}` : null,
    "",
    `Nom : ${customer.name.trim()}`,
    `Téléphone : ${customer.phone.trim()}`,
    `Adresse : ${customer.address.trim()}`,
    "",
    "Merci de confirmer la disponibilité et les frais de livraison.",
  ].filter(Boolean).join("\n");
}

export function openWhatsAppOrder(orderData) {
  const message = buildOrderMessage(orderData);
  const url = getWhatsAppUrl(message);
  // Retourne l'URL : l'appelant peut l'ouvrir avec window.location.assign(url).
  return url;
}
