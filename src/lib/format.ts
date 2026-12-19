export function formatPrice(p: { amount: number; currency: string } | null | undefined, locale = "en-IN") {
  if (!p) return null;
  return new Intl.NumberFormat(locale, { style: "currency", currency: p.currency, maximumFractionDigits: 0 }).format(p.amount);
}
