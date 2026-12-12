import { createContext, useContext, useState, useEffect } from "react";
const CartContext = createContext(null);
const key = "tech-shop-cart";
function loadCart() {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data)
      ? data.filter(
          (p) =>
            p &&
            Number.isFinite(p.price) &&
            Number.isInteger(p.quantity) &&
            p.quantity > 0,
        )
      : [];
  } catch {
    return [];
  }
}
export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => loadCart());
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(cart));
  }, [cart]);
  function addProduct(p) {
    if (!p.inStock) return;
    setCart((old) =>
      old.some((i) => i.productId === p.id)
        ? old.map((i) =>
            i.productId === p.id ? { ...i, quantity: i.quantity + 1 } : i,
          )
        : [
            ...old,
            {
              productId: p.id,
              title: p.title,
              price: p.price,
              image: p.image,
              quantity: 1,
            },
          ],
    );
  }
  function changeQuantity(id, amount) {
    setCart((old) =>
      old
        .map((i) =>
          i.productId === id ? { ...i, quantity: i.quantity + amount } : i,
        )
        .filter((i) => i.quantity > 0),
    );
  }
  function removeProduct(id) {
    setCart((old) => old.filter((i) => i.productId !== id));
  }
  return (
    <CartContext.Provider
      value={{
        cart,
        addProduct,
        changeQuantity,
        removeProduct,
        clearCart: () => setCart([]),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
export function useCartContext() {
  const c = useContext(CartContext);
  if (!c) throw new Error("CartProvider отсутствует");
  return c;
}
