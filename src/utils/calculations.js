export function calculateCart(cart) {
  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const discountPercent = subtotal >= 50000 ? 10 : 0;
  const discount = (subtotal * discountPercent) / 100;
  const vat = (subtotal - discount) * 0.2;
  return {
    subtotal,
    discountPercent,
    discount,
    vat,
    total: subtotal - discount + vat,
  };
}
