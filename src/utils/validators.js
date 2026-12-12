export function validateRange(min, max) {
  if (
    (min !== '' && !Number.isFinite(Number(min))) ||
    (max !== '' && !Number.isFinite(Number(max)))
  ) {
    return 'Введите корректное число';
  }

  if (
    (min !== '' && Number(min) < 0) ||
    (max !== '' && Number(max) < 0)
  ) {
    return 'Цена не может быть отрицательной';
  }

  if (
    min !== '' &&
    max !== '' &&
    Number(min) > Number(max)
  ) {
    return 'Минимальная цена не может быть больше максимальной';
  }

  return '';
}

export function validateOrder(values) {
  const errors = {};

  const fullName = values.fullName.trim();

  if (
    !/^[а-яёa-z-]+(?:\s+[а-яёa-z-]+){1,2}$/i.test(fullName)
  ) {
    errors.fullName = 'Введите фамилию и имя';
  }

  if (
    !/^[^\s@]+@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(
      values.email.trim()
    )
  ) {
    errors.email = 'Введите корректную электронную почту';
  }

  const phone = values.phone.replace(/\D/g, '');

  if (
    !/^\+?[\d\s()-]+$/.test(values.phone) ||
    !/^[78]\d{10}$/.test(phone)
  ) {
    errors.phone = 'Введите корректный номер телефона';
  }

  if (
    values.address.trim().length < 10 ||
    !/[а-яёa-z]/i.test(values.address) ||
    !/\d/.test(values.address)
  ) {
    errors.address = 'Укажите город, улицу и номер дома';
  }

  if (
    !['courier', 'pickup'].includes(values.deliveryType)
  ) {
    errors.deliveryType = 'Выберите способ доставки';
  }

  if (values.comment.length > 200) {
    errors.comment =
      'Комментарий не должен превышать 200 символов';
  }

  return errors;
}