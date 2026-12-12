import s from "./FilterBar.module.css";
export const initialFilters = {
  query: "",
  category: "",
  min: "",
  max: "",
  inStock: false,
};
export default function FilterBar({ filters, setFilters, rangeError }) {
  function change(e) {
    const { name, value, checked, type } = e.target;
    setFilters((old) => ({
      ...old,
      [name]: type === "checkbox" ? checked : value,
    }));
  }
  return (
    <section className={s.panel} aria-label="Фильтры">
      <label>
        Поиск
        <input
          name="query"
          value={filters.query}
          onChange={change}
          placeholder="Название товара"
        />
      </label>
      <label>
        Категория
        <select name="category" value={filters.category} onChange={change}>
          <option value="">Все категории</option>
          {["Смартфоны", "Ноутбуки", "Аксессуары", "Мониторы"].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      {["min", "max"].map((name) => (
        <label key={name}>
          {name === "min" ? "Цена от" : "Цена до"}
          <input
            type="number"
            name={name}
            value={filters[name]}
            onChange={change}
            aria-invalid={!!rangeError}
            aria-describedby={rangeError ? "range-error" : undefined}
          />
        </label>
      ))}
      <label className={s.check}>
        <input
          type="checkbox"
          name="inStock"
          checked={filters.inStock}
          onChange={change}
        />
        Только в наличии
      </label>
      <button onClick={() => setFilters(initialFilters)}>
        Сбросить фильтры
      </button>
      {rangeError && (
        <p id="range-error" role="alert">
          {rangeError}
        </p>
      )}
    </section>
  );
}
