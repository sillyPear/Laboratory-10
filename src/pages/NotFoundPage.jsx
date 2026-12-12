import { Link } from "react-router-dom";
import s from "./Pages.module.css";
export default function NotFoundPage() {
  return (
    <section className={s.panel}>
      <h1>404 — Страница не найдена</h1>
      <Link to="/">Вернуться на главную</Link>
    </section>
  );
}
