import { useParams, useNavigate, useLocation } from "react-router-dom";
import { getProductById } from "../api/client";
import useRequest from "../hooks/useRequest";
import { useCartContext } from "../context/CartContext";
import { formatPrice } from "../utils/formatters";
import StatusView from "../components/StatusView/StatusView";
import { ProductImage } from "../components/ProductCard/ProductCard";
import s from "./Pages.module.css";
export default function DetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { addProduct } = useCartContext();
  const request = useRequest(getProductById, id);
  const p = request.data;
  return (
    <section>
      <button onClick={() => navigate(location.state?.from || "/")}>
        ← Назад
      </button>
      <StatusView {...request} />
      {request.status === "success" && p && (
        <article className={s.details}>
          <ProductImage image={p.image} title={p.title} />
          <div>
            <h1>{p.title}</h1>
            <p>{p.category}</p>
            <p>{p.description}</p>
            <p>Рейтинг: {p.rating} ★</p>
            <h2>{formatPrice(p.price)}</h2>
            <p>{p.inStock ? "В наличии" : "Нет в наличии"}</p>
            <button disabled={!p.inStock} onClick={() => addProduct(p)}>
              Добавить в корзину
            </button>
          </div>
        </article>
      )}
    </section>
  );
}
