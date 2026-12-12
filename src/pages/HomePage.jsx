import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { getProducts } from "../api/client";
import useDebounce from "../hooks/useDebounce";
import useRequest from "../hooks/useRequest";
import { validateRange } from "../utils/validators";
import FilterBar, { initialFilters } from "../components/FilterBar/FilterBar";
import ProductCard from "../components/ProductCard/ProductCard";
import StatusView from "../components/StatusView/StatusView";
import s from "./Pages.module.css";
export default function HomePage() {
  const [params, setParams] = useSearchParams();
  const filters = useMemo(
    () => ({
      ...initialFilters,
      ...Object.fromEntries(params),
      inStock: params.get("inStock") === "true",
    }),
    [params],
  );
  function setFilters(next) {
    const v = typeof next === "function" ? next(filters) : next;
    setParams(
      Object.fromEntries(
        Object.entries(v).filter(
          ([, value]) => value !== "" && value !== false,
        ),
      ),
      { replace: true },
    );
  }
  const query = useDebounce(filters.query, 300);
  const request = useRequest(getProducts, query);
  const rangeError = validateRange(filters.min, filters.max);
  const products = useMemo(
    () =>
      rangeError
        ? []
        : (request.data || []).filter(
            (p) =>
              (!filters.category || p.category === filters.category) &&
              (filters.min === "" || p.price >= Number(filters.min)) &&
              (filters.max === "" || p.price <= Number(filters.max)) &&
              (!filters.inStock || p.inStock),
          ),
    [request.data, filters, rangeError],
  );
  return (
    <section>
      <h1>Каталог электроники</h1>
      <FilterBar {...{ filters, setFilters, rangeError }} />
      <StatusView {...request} empty={!rangeError && !products.length} />
      {request.status === "success" && !rangeError && (
        <>
          <p>Найдено товаров: {products.length}</p>
          <section className={s.products} aria-label="Товары">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </section>
        </>
      )}
    </section>
  );
}
