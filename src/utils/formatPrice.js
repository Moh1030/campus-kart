export function formatPrice(price = 0) {
  return `₹${new Intl.NumberFormat("en-IN").format(price)}`;
}
