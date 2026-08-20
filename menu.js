// Gulru Bakery menu data, in English / Uzbek / Russian.
// `image` files live in ./images and must be named `<slug>.jpg` (see images/README.md).
// `price` is left blank (fill in real prices) — the bot skips the price line if empty.

const categories = [
  {
    key: "coffee",
    name: { en: "☕ Coffee", uz: "☕ Qahva", ru: "☕ Кофе" },
    items: [
      { slug: "ice-americano", name: { en: "Ice Americano", uz: "Muzli Americano", ru: "Айс Американо" }, price: "45 000 so'm" },
      { slug: "americano", name: { en: "Americano", uz: "Americano", ru: "Американо" }, price: "35 000 so'm" },
      { slug: "ice-latte", name: { en: "Ice Latte", uz: "Muzli Latte", ru: "Айс Латте" }, price: "45 000 so'm" },
      { slug: "latte", name: { en: "Latte", uz: "Latte", ru: "Латте" }, price: "35 000 so'm" },
      { slug: "ice-cappuccino", name: { en: "Ice Cappuccino", uz: "Muzli Cappuccino", ru: "Айс Капучино" }, price: "45 000 so'm" },
      { slug: "cappuccino", name: { en: "Cappuccino", uz: "Cappuccino", ru: "Капучино" }, price: "35 000 so'm" },
      { slug: "espresso", name: { en: "Espresso", uz: "Espresso", ru: "Эспрессо" }, price: "35 000 so'm" },
      { slug: "raf", name: { en: "Raf", uz: "Raf", ru: "Раф" }, price: "" },
      { slug: "flat-white", name: { en: "Flat White", uz: "Flet Vayt", ru: "Флэт Уайт" }, price: "" },
    ],
  },
  {
    key: "bubble-tea",
    name: { en: "🧋 Bubble Tea", uz: "🧋 Bubble Tea", ru: "🧋 Баблти" },
    items: [
      { slug: "bubble-tea-classic", name: { en: "Bubble Tea Classic", uz: "Bubble Tea Klassik", ru: "Баблти Классик" }, price: "" },
    ],
  },
  {
    key: "food",
    name: { en: "🍔 Food", uz: "🍔 Taomlar", ru: "🍔 Еда" },
    items: [
      { slug: "hot-dog", name: { en: "Hot Dog", uz: "Hot Dog", ru: "Хот-дог" }, price: "" },
      { slug: "ramen", name: { en: "Ramen", uz: "Ramen", ru: "Рамен" }, price: "" },
      { slug: "kuksi", name: { en: "Kuksi", uz: "Kuksi", ru: "Кукси" }, price: "" },
      { slug: "somsa-tovuq-sir", name: { en: "Somsa Tovuq-sir (Chicken & Cheese)", uz: "Tovuq-sir somsa", ru: "Самса с курицей и сыром" }, price: "" },
      { slug: "somsa-goshtlik", name: { en: "Somsa Goshtlik (Meat)", uz: "Go'shtli somsa", ru: "Самса с мясом" }, price: "" },
      { slug: "somsa-qovoqlik", name: { en: "Somsa Qovoqlik (Pumpkin)", uz: "Qovoqli somsa", ru: "Самса с тыквой" }, price: "" },
      { slug: "mini-somsa-goshtlik", name: { en: "Mini Somsa (Meat)", uz: "Mini go'shtli somsa", ru: "Мини самса с мясом" }, price: "" },
      { slug: "somsa-kok", name: { en: "Somsa Kok (Herbs)", uz: "Ko'k somsa", ru: "Самса с зеленью" }, price: "" },
    ],
  },
  {
    key: "desserts",
    name: { en: "🍰 Desserts", uz: "🍰 Shirinliklar", ru: "🍰 Десерты" },
    items: [
      { slug: "medovik", name: { en: "Medovik", uz: "Medovik", ru: "Медовик" }, price: "" },
      { slug: "napoleon", name: { en: "Napoleon", uz: "Napoleon", ru: "Наполеон" }, price: "" },
      { slug: "snikers-dessert", name: { en: "Snickers Dessert", uz: "Snikers desert", ru: "Сникерс десерт" }, price: "" },
      { slug: "malinoviy-dessert", name: { en: "Raspberry Dessert", uz: "Malinali desert", ru: "Малиновый десерт" }, price: "" },
      { slug: "matilda", name: { en: "Matilda", uz: "Matilda", ru: "Матильда" }, price: "" },
      { slug: "fistashka", name: { en: "Fistashka (Pistachio)", uz: "Fistashka", ru: "Фисташка" }, price: "" },
    ],
  },
];

function findItemBySlug(slug) {
  for (const category of categories) {
    const item = category.items.find((i) => i.slug === slug);
    if (item) return { item, category };
  }
  return null;
}

module.exports = { categories, findItemBySlug };
