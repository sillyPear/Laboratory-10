const products = [
  [
    1,
    "Смартфон Samsung Galaxy",
    "Смартфоны",
    34990,
    true,
    4.8,
    "photo-1610945265064-0e34e5519bbf",
  ],
  [
    2,
    "Apple iPhone",
    "Смартфоны",
    79990,
    true,
    4.9,
    "photo-1511707171634-5f897ff02aa9",
  ],
  [
    3,
    "Ноутбук ASUS VivoBook",
    "Ноутбуки",
    54990,
    true,
    4.7,
    "photo-1496181133206-80ce9b88a853",
  ],
  [
    4,
    "Ноутбук Lenovo IdeaPad",
    "Ноутбуки",
    45990,
    false,
    4.6,
    "photo-1588872657578-7efd1f1555ed",
  ],
  [
    5,
    "Наушники Sony",
    "Аксессуары",
    8990,
    true,
    4.8,
    "photo-1505740420928-5e560c06d30e",
  ],
  [
    6,
    "Мышь Logitech",
    "Аксессуары",
    2990,
    true,
    4.5,
    "photo-1527814050087-3793815479db",
  ],
  [
    7,
    "Монитор Samsung",
    "Мониторы",
    19990,
    true,
    4.7,
    "photo-1527443224154-c4a3942d3acf",
  ],
  [
    8,
    "Монитор LG",
    "Мониторы",
    24990,
    false,
    4.6,
    "photo-1547082299-de196ea013d6",
  ],
].map(([id, title, category, price, inStock, rating, image]) => ({
  id,
  title,
  category,
  price,
  inStock,
  rating,
  image: `https://images.unsplash.com/${image}?w=600&h=400&fit=crop&auto=format&q=80`,
  description: `${title} — товар для повседневного использования.`,
}));

function delay(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Отмена", "AbortError"));
      return;
    }

    const abort = () => {
      clearTimeout(timer);
      reject(new DOMException("Отмена", "AbortError"));
    };

    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", abort);
      resolve();
    }, ms);

    signal?.addEventListener("abort", abort, { once: true });
  });
}

export async function getProducts(query = "", signal) {
  await delay(700, signal);

  return products.filter((p) =>
    p.title.toLowerCase().includes(query.trim().toLowerCase()),
  );
}

export async function getProductById(id, signal) {
  await delay(500, signal);

  const p = products.find((p) => p.id === Number(id));

  if (!p) throw new Error("Товар не найден");

  return p;
}