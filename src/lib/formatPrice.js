// `amount` is in the smallest currency unit (paise for INR), same as Stripe.
export const formatPrice = (amount, currency = "inr") =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency.toUpperCase(),
    maximumFractionDigits: 2,
  }).format((amount ?? 0) / 100);
