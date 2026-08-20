const strings = {
  chooseLanguage: {
    en: "Please choose your language:",
    uz: "Tilni tanlang:",
    ru: "Пожалуйста, выберите язык:",
  },
  welcome: {
    en: "Welcome to Gulru Bakery! 🥐 Choose a category:",
    uz: "Gulru Bakery'ga xush kelibsiz! 🥐 Bo'limni tanlang:",
    ru: "Добро пожаловать в Gulru Bakery! 🥐 Выберите категорию:",
  },
  backToMenu: {
    en: "⬅ Back to menu",
    uz: "⬅ Menyuga qaytish",
    ru: "⬅ Назад в меню",
  },
  categoryFooter: {
    en: (category) => `That's our ${category} menu!`,
    uz: (category) => `Bu bizning ${category} menyumiz!`,
    ru: (category) => `Это наше меню ${category}!`,
  },
  photoComingSoon: {
    en: "(photo coming soon)",
    uz: "(surat tez orada qo'shiladi)",
    ru: "(фото скоро появится)",
  },
  languageChanged: {
    en: "Language set to English ✅",
    uz: "Til o'zbekchaga o'rnatildi ✅",
    ru: "Язык изменён на русский ✅",
  },
  addToCart: {
    en: "🛒 Add to order",
    uz: "🛒 Buyurtmaga qo'shish",
    ru: "🛒 В заказ",
  },
  addedToCart: {
    en: (name) => `Added: ${name} ✅`,
    uz: (name) => `Qo'shildi: ${name} ✅`,
    ru: (name) => `Добавлено: ${name} ✅`,
  },
  viewCart: {
    en: "🛒 View Cart",
    uz: "🛒 Buyurtmam",
    ru: "🛒 Корзина",
  },
  cartEmpty: {
    en: "Your cart is empty. Add some items from the menu first! 🥐",
    uz: "Buyurtmangiz bo'sh. Avval menyudan mahsulot tanlang! 🥐",
    ru: "Ваша корзина пуста. Сначала выберите товары из меню! 🥐",
  },
  cartTitle: {
    en: "🛒 Your order:",
    uz: "🛒 Sizning buyurtmangiz:",
    ru: "🛒 Ваш заказ:",
  },
  checkoutBtn: {
    en: "✅ Checkout",
    uz: "✅ Buyurtmani rasmiylashtirish",
    ru: "✅ Оформить заказ",
  },
  askName: {
    en: "Great! What's your name?",
    uz: "Ajoyib! Ismingiz nima?",
    ru: "Отлично! Как вас зовут?",
  },
  askPhone: {
    en: "Thanks! Now send your phone number 📱",
    uz: "Rahmat! Endi telefon raqamingizni yuboring 📱",
    ru: "Спасибо! Теперь отправьте номер телефона 📱",
  },
  orderConfirmed: {
    en: "✅ Your order has been sent! We'll contact you shortly to confirm pickup.",
    uz: "✅ Buyurtmangiz qabul qilindi! Tez orada siz bilan bog'lanamiz.",
    ru: "✅ Ваш заказ отправлен! Мы скоро свяжемся с вами, чтобы подтвердить.",
  },
  enterPassword: {
    en: "🔒 Please enter the access password:",
    uz: "🔒 Kirish parolini kiriting:",
    ru: "🔒 Введите пароль доступа:",
  },
  wrongPassword: {
    en: "❌ Wrong password. Try again:",
    uz: "❌ Parol noto'g'ri. Qayta urinib ko'ring:",
    ru: "❌ Неверный пароль. Попробуйте снова:",
  },
  accessGranted: {
    en: "✅ Access granted. You'll now receive new Gulru Bakery orders in this chat.",
    uz: "✅ Kirish tasdiqlandi. Endi bu yerda Gulru Bakery buyurtmalarini olasiz.",
    ru: "✅ Доступ разрешён. Теперь вы будете получать здесь новые заказы Gulru Bakery.",
  },
  alreadyRegistered: {
    en: "You're already registered. You'll get new orders here.",
    uz: "Siz allaqachon ro'yxatdan o'tgansiz. Buyurtmalar shu yerga keladi.",
    ru: "Вы уже зарегистрированы. Заказы будут приходить сюда.",
  },
};

const languageNames = {
  en: "🇬🇧 English",
  uz: "🇺🇿 O'zbekcha",
  ru: "🇷🇺 Русский",
};

function t(key, lang, ...args) {
  const entry = strings[key];
  const value = entry[lang] || entry.en;
  return typeof value === "function" ? value(...args) : value;
}

module.exports = { t, languageNames };
