import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useCartContext } from "../context/CartContext";
import { calculateCart } from "../utils/calculations";
import { formatPrice } from "../utils/formatters";
import OrderForm from "../components/OrderForm/OrderForm";
import s from "./Pages.module.css";
export default function CheckoutPage() {
  const { cart, clearCart } = useCartContext();
  const [completed, setCompleted] = useState(false);
  const t = useMemo(() => calculateCart(cart), [cart]);
  if (completed)
    return (
      <section className={s.panel}>
        <h1>Заказ успешно оформлен!</h1>
        <p role="status">Спасибо за покупку.</p>
        <Link to="/">Вернуться в каталог</Link>
      </section>
    );
  if (!cart.length)
    return (
      <section className={s.panel}>
        <h1>Оформление заказа</h1>
        <p>Добавьте товары в корзину.</p>
        <Link to="/">Перейти в каталог</Link>
      </section>
    );
  return (
    <section>
      <h1>Оформление заказа</h1>
      <div className={s.panel}>Сумма заказа: {formatPrice(t.total)}</div>
      <OrderForm
        onSuccess={() => {
          setCompleted(true);
          clearCart();
        }}
      />
    </section>
  );
}
