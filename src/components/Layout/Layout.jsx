import { NavLink, Outlet } from 'react-router-dom';
import { useMemo } from 'react';
import { useCartContext } from '../../context/CartContext';
import { calculateCart } from '../../utils/calculations';
import { formatPrice } from '../../utils/formatters';
import styles from './Layout.module.css';

export default function Layout() {
  const { cart } = useCartContext();

  const count = useMemo(
    () =>
      cart.reduce(
        (sum, item) => sum + item.quantity,
        0
      ),
    [cart]
  );

  const totals = useMemo(
    () => calculateCart(cart),
    [cart]
  );

  const linkClass = ({ isActive }) =>
    isActive ? styles.active : styles.link;

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <strong className={styles.logo}>
          TechShop
        </strong>

        <nav
          className={styles.nav}
          aria-label="Основное меню"
        >
          <NavLink
            to="/"
            end
            className={linkClass}
          >
            Каталог
          </NavLink>

          <NavLink
            to="/cart"
            className={linkClass}
          >
            Корзина ({count})
          </NavLink>

          <NavLink
            to="/checkout"
            className={linkClass}
          >
            Оформление заказа
          </NavLink>
        </nav>
      </header>

      <aside className={styles.sidebar}>
        <h2>Ваша корзина</h2>

        <p>Товаров: {count}</p>

        <p>
          Итого: {formatPrice(totals.total)}
        </p>

        <NavLink to="/cart">
          Перейти в корзину
        </NavLink>
      </aside>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        TechShop — интернет-магазин
      </footer>
    </div>
  );
}