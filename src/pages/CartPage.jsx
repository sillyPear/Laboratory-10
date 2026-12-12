import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useCartContext } from '../context/CartContext';
import { calculateCart } from '../utils/calculations';
import { formatPrice } from '../utils/formatters';
import styles from './Pages.module.css';

export default function CartPage() {
  const {
    cart,
    changeQuantity,
    removeProduct,
    clearCart
  } = useCartContext();

  const totals = useMemo(
    () => calculateCart(cart),
    [cart]
  );

  return (
    <section>
      <h1>Корзина</h1>

      {cart.length === 0 ? (
        <div className={styles.panel}>
          <p>Ваша корзина пуста</p>

          <Link to="/" className={styles.linkButton}>
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <>
          <section
            className={styles.cartList}
            aria-label="Товары корзины"
          >
            {cart.map(item => (
              <article
                key={item.productId}
                className={styles.cartItem}
              >
                <img
                  src={item.image || '/placeholder.svg'}
                  alt={item.title}
                  onError={event => {
                    event.currentTarget.src = '/placeholder.svg';
                  }}
                />

                <div className={styles.cartInfo}>
                  <h2>{item.title}</h2>

                  <p>{formatPrice(item.price)}</p>

                  <div className={styles.actions}>
                    <button
                      aria-label={`Уменьшить количество: ${item.title}`}
                      onClick={() =>
                        changeQuantity(item.productId, -1)
                      }
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      aria-label={`Увеличить количество: ${item.title}`}
                      onClick={() =>
                        changeQuantity(item.productId, 1)
                      }
                    >
                      +
                    </button>
                  </div>

                  <p>
                    Сумма:{' '}
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>

                <button
                  className={styles.danger}
                  onClick={() =>
                    removeProduct(item.productId)
                  }
                >
                  Удалить
                </button>
              </article>
            ))}
          </section>

          <section className={styles.panel}>
            <h2>Расчёт стоимости</h2>

            <p>
              Подытог: {formatPrice(totals.subtotal)}
            </p>

            <p>
              Скидка ({totals.discountPercent}%):{' '}
              {formatPrice(totals.discount)}
            </p>

            <p>
              НДС (20%): {formatPrice(totals.vat)}
            </p>

            <h2>
              Итого: {formatPrice(totals.total)}
            </h2>

            <div className={styles.actions}>
              <Link
                to="/checkout"
                className={styles.linkButton}
              >
                Оформить заказ
              </Link>

              <button
                className={styles.danger}
                onClick={clearCart}
              >
                Очистить корзину
              </button>
            </div>
          </section>
        </>
      )}
    </section>
  );
}