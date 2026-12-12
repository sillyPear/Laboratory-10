export const formatPrice = (value) =>
  value.toLocaleString("ru-RU", { style: "currency", currency: "RUB" });
