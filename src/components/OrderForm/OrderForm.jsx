import { useState } from "react";
import { validateOrder } from "../../utils/validators";
import s from "./OrderForm.module.css";
const initial = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  deliveryType: "",
  comment: "",
};
const fields = [
  ["fullName", "ФИО", "text"],
  ["email", "Электронная почта", "email"],
  ["phone", "Телефон", "tel"],
  ["address", "Адрес", "text"],
  ["deliveryType", "Способ доставки", "select"],
  ["comment", "Комментарий к заказу", "textarea"],
];
export default function OrderForm({ onSuccess }) {
  const [values, setValues] = useState(initial);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const errors = validateOrder(values);
  function submit(e) {
    e.preventDefault();
    setSubmitted(true);
    if (!Object.keys(errors).length) onSuccess(values);
  }
  return (
    <form className={s.form} noValidate onSubmit={submit}>
      <h2>Данные покупателя</h2>
      {fields.map(([name, label, type]) => {
        const visible =
          !!errors[name] && (touched[name] || submitted || name === "comment");
        const props = {
          id: name,
          name,
          value: values[name],
          onChange: (e) =>
            setValues((old) => ({ ...old, [name]: e.target.value })),
          onBlur: () => setTouched((old) => ({ ...old, [name]: true })),
          "aria-invalid": !!visible,
          "aria-describedby":
            [
              name === "comment" ? "comment-count" : "",
              visible ? `${name}-error` : "",
            ]
              .filter(Boolean)
              .join(" ") || undefined,
        };
        return (
          <div className={s.field} key={name}>
            <label htmlFor={name}>{label}</label>
            {type === "select" ? (
              <select {...props} required>
                <option value="">Выберите способ доставки</option>
                <option value="courier">Курьер</option>
                <option value="pickup">Самовывоз</option>
              </select>
            ) : type === "textarea" ? (
              <textarea {...props} rows={4} />
            ) : (
              <input {...props} type={type} required />
            )}
            {name === "comment" && (
              <span
                id="comment-count"
                className={values.comment.length > 200 ? s.limit : s.counter}
              >
                {values.comment.length} / 200
              </span>
            )}
            {visible && (
              <span id={`${name}-error`} role="alert">
                {errors[name]}
              </span>
            )}
          </div>
        );
      })}
      <button type="submit">Подтвердить заказ</button>
    </form>
  );
}
