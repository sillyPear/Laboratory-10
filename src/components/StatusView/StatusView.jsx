import s from "./StatusView.module.css";
export default function StatusView({ status, error, onRetry, empty }) {
  if (status === "idle") return <p>Ожидание загрузки...</p>;
  if (status === "loading")
    return (
      <div className={s.message} role="status">
        <span className={s.spinner} />
        Загрузка...
      </div>
    );
  if (status === "error")
    return (
      <div className={s.message}>
        <p role="alert">{error}</p>
        <button onClick={onRetry}>Повторить</button>
      </div>
    );
  if (empty) return <p className={s.message}>Товары не найдены</p>;
  return null;
}
