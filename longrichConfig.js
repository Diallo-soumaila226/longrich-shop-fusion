// Configuration centrale Longrich Shop.
// Les variables VITE_* sont publiques côté navigateur : ne jamais y mettre une clé service_role.
const env = import.meta.env || {};

export const LONGRICH_CONFIG = Object.freeze({
  shopName: "Longrich Shop",
  currency: "FCFA",
  whatsappNumber: String(env.VITE_WHATSAPP_NUMBER || "22670713314").replace(/\D/g, ""),
  supportMessage: "Bonjour Longrich Shop, j'ai besoin d'informations sur vos produits.",
});

export function formatPrice(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return "Prix à confirmer";
  return new Intl.NumberFormat("fr-FR", {
    maximumFractionDigits: 0,
  }).format(amount) + " " + LONGRICH_CONFIG.currency;
}

export function getWhatsAppUrl(message) {
  const number = LONGRICH_CONFIG.whatsappNumber;
  if (!number) throw new Error("Le numéro WhatsApp de la boutique n'est pas configuré.");
  return `https://wa.me/${number}?text=${encodeURIComponent(String(message || ""))}`;
}
