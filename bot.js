require("dotenv").config();
const fs = require("fs");
const path = require("path");
const TelegramBot = require("node-telegram-bot-api");
const { categories, findItemBySlug } = require("./menu");
const { t, languageNames } = require("./i18n");
const {
  getLang,
  setLang,
  addItem,
  removeItem,
  getCartEntries,
  clearCart,
  getOrderState,
  setOrderState,
  clearOrderState,
} = require("./state");
const { notifyAdmin } = require("./notifyAdmin");

const token = process.env.BOT_TOKEN;
if (!token) {
  console.error("Missing BOT_TOKEN. Copy .env.example to .env and add your bot token.");
  process.exit(1);
}

const bot = new TelegramBot(token, { polling: true });

function languageKeyboard() {
  return {
    reply_markup: {
      inline_keyboard: Object.entries(languageNames).map(([code, label]) => [
        { text: label, callback_data: `lang:${code}` },
      ]),
    },
  };
}

function categoryKeyboard(lang) {
  return {
    reply_markup: {
      inline_keyboard: categories.map((c) => [
        { text: c.name[lang], callback_data: `cat:${c.key}` },
      ]),
    },
  };
}

function footerKeyboard(lang) {
  return {
    reply_markup: {
      inline_keyboard: [
        [{ text: t("viewCart", lang), callback_data: "cart" }],
        [{ text: t("backToMenu", lang), callback_data: "menu" }],
      ],
    },
  };
}

async function sendLanguagePicker(chatId) {
  await bot.sendMessage(chatId, "🌐 English / O'zbekcha / Русский", languageKeyboard());
}

async function sendWelcome(chatId) {
  const lang = getLang(chatId);
  await bot.sendMessage(chatId, t("welcome", lang), categoryKeyboard(lang));
}

async function sendCategory(chatId, categoryKey) {
  const lang = getLang(chatId);
  const category = categories.find((c) => c.key === categoryKey);
  if (!category) return;

  for (const item of category.items) {
    const imagePath = path.join(__dirname, "images", `${item.slug}.jpg`);
    const name = item.name[lang];
    const caption = item.price ? `${name}\n${item.price}` : name;
    const itemKeyboard = {
      reply_markup: {
        inline_keyboard: [[{ text: t("addToCart", lang), callback_data: `add:${item.slug}` }]],
      },
    };

    if (fs.existsSync(imagePath)) {
      await bot.sendPhoto(chatId, imagePath, { caption, ...itemKeyboard });
    } else {
      await bot.sendMessage(chatId, `${caption}\n${t("photoComingSoon", lang)}`, itemKeyboard);
    }
  }

  await bot.sendMessage(chatId, t("categoryFooter", lang, category.name[lang]), footerKeyboard(lang));
}

async function sendCartView(chatId) {
  const lang = getLang(chatId);
  const entries = getCartEntries(chatId);

  if (!entries.length) {
    await bot.sendMessage(chatId, t("cartEmpty", lang), categoryKeyboard(lang));
    return;
  }

  const lines = entries.map(({ slug, qty }) => {
    const found = findItemBySlug(slug);
    const name = found ? found.item.name[lang] : slug;
    return `${name} x${qty}`;
  });

  const removeButtons = entries.map(({ slug, qty }) => {
    const found = findItemBySlug(slug);
    const name = found ? found.item.name[lang] : slug;
    return [{ text: `➖ ${name} (${qty})`, callback_data: `rm:${slug}` }];
  });

  const keyboard = [
    ...removeButtons,
    [{ text: t("checkoutBtn", lang), callback_data: "checkout" }],
    [{ text: t("backToMenu", lang), callback_data: "menu" }],
  ];

  await bot.sendMessage(chatId, `${t("cartTitle", lang)}\n\n${lines.join("\n")}`, {
    reply_markup: { inline_keyboard: keyboard },
  });
}

function buildOrderSummary(name, phone, entries) {
  const lines = entries.map(({ slug, qty }) => {
    const found = findItemBySlug(slug);
    const itemName = found ? found.item.name.en : slug;
    return `• ${itemName} x${qty}`;
  });
  return `🆕 New order — Gulru Bakery\n\nName: ${name}\nPhone: ${phone}\n\nItems:\n${lines.join("\n")}`;
}

bot.onText(/\/start/, (msg) => {
  sendLanguagePicker(msg.chat.id);
});

bot.onText(/\/menu/, (msg) => {
  sendWelcome(msg.chat.id);
});

bot.onText(/\/language/, (msg) => {
  sendLanguagePicker(msg.chat.id);
});

bot.onText(/\/cart/, (msg) => {
  sendCartView(msg.chat.id);
});

bot.on("callback_query", async (query) => {
  const chatId = query.message.chat.id;
  const data = query.data;
  const lang = getLang(chatId);

  try {
    if (data.startsWith("lang:")) {
      const newLang = data.slice(5);
      setLang(chatId, newLang);
      await bot.sendMessage(chatId, t("languageChanged", newLang));
      await sendWelcome(chatId);
      await bot.answerCallbackQuery(query.id);
    } else if (data === "menu") {
      await sendWelcome(chatId);
      await bot.answerCallbackQuery(query.id);
    } else if (data.startsWith("cat:")) {
      const categoryKey = data.slice(4);
      await sendCategory(chatId, categoryKey);
      await bot.answerCallbackQuery(query.id);
    } else if (data.startsWith("add:")) {
      const slug = data.slice(4);
      addItem(chatId, slug);
      const found = findItemBySlug(slug);
      const name = found ? found.item.name[lang] : slug;
      await bot.answerCallbackQuery(query.id, { text: t("addedToCart", lang, name) });
    } else if (data === "cart") {
      await sendCartView(chatId);
      await bot.answerCallbackQuery(query.id);
    } else if (data.startsWith("rm:")) {
      const slug = data.slice(3);
      removeItem(chatId, slug);
      await sendCartView(chatId);
      await bot.answerCallbackQuery(query.id);
    } else if (data === "checkout") {
      const entries = getCartEntries(chatId);
      if (!entries.length) {
        await bot.sendMessage(chatId, t("cartEmpty", lang), categoryKeyboard(lang));
      } else {
        setOrderState(chatId, { step: "name" });
        await bot.sendMessage(chatId, t("askName", lang));
      }
      await bot.answerCallbackQuery(query.id);
    } else {
      await bot.answerCallbackQuery(query.id);
    }
  } catch (err) {
    console.error(err);
    await bot.answerCallbackQuery(query.id, { text: "Something went wrong, try again." });
  }
});

bot.on("message", async (msg) => {
  if (!msg.text || msg.text.startsWith("/")) return;

  const chatId = msg.chat.id;
  const orderState = getOrderState(chatId);
  if (!orderState) return;

  const lang = getLang(chatId);

  if (orderState.step === "name") {
    orderState.name = msg.text.trim();
    orderState.step = "phone";
    setOrderState(chatId, orderState);
    await bot.sendMessage(chatId, t("askPhone", lang));
  } else if (orderState.step === "phone") {
    const phone = msg.text.trim();
    const entries = getCartEntries(chatId);
    const summary = buildOrderSummary(orderState.name, phone, entries);

    await notifyAdmin(summary);
    clearCart(chatId);
    clearOrderState(chatId);

    await bot.sendMessage(chatId, t("orderConfirmed", lang), categoryKeyboard(lang));
  }
});

console.log("Gulru Bakery bot is running...");
