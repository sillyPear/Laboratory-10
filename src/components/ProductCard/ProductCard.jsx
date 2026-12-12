import { Link, useLocation } from "react-router-dom";
import { useCartContext } from "../../context/CartContext";
import { formatPrice } from "../../utils/formatters";
import s from "./ProductCard.module.css";
export function ProductImage({ image, title }) {
  return (
    <img
      src={image || "/placeholder.svg"}
      alt={title}
      onError={(e) => {
        if (!e.currentTarget.src.endsWith("/placeholder.svg"))
          e.currentTarget.src = "/placeholder.svg";
      }}
    />
  );
}
export default function ProductCard({ product: p }) {
  const { addProduct } = useCartContext();
  const location = useLocation();
  return (
    <article className={s.card}>
      <ProductImage image={p.image} title={p.title} />
      <span>{p.category}</span>
      <h2>
        <Link
          to={`/product/${p.id}`}
          state={{ from: location.pathname + location.search }}
        >
          {p.title}
        </Link>
      </h2>
      <p>Рейтинг: {p.rating} ★</p>
      <strong>{formatPrice(p.price)}</strong>
      <p>{p.inStock ? "В наличии" : "Нет в наличии"}</p>
      <button disabled={!p.inStock} onClick={() => addProduct(p)}>
        В корзину
      </button>
    </article>
  );
}
