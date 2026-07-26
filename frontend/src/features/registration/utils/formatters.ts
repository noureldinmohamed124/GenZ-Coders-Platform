export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency: "EGP",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDuration(weeks: number, sessions: number): string {
  return `${weeks} weeks · ${sessions} sessions`;
}
