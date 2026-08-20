require("dotenv").config();
const fs = require("fs");
const path = require("path");
const TelegramBot = require("node-telegram-bot-api");
const { t, languageNames } = require("./i18n");

const token = process.env.ADMIN_BOT_TOKEN;
const password = process.env.ADMIN_PASSWORD;

if (!token) {
  console.error("Missing ADMIN_BOT_TOKEN. Copy .env.example to .env and add your admin bot token.");
  process.exit(1);
}
if (!password) {
  console.error("Missing ADMIN_PASSWORD. Set one in .env.");
  process.exit(1);
}

const adminChatsPath = path.join(__dirname, "admin-chats.json");

function loadAdminChats() {
  try {
    return JSON.parse(fs.readFileSync(adminChatsPath, "utf8"));
  } catch {
    return [];
  }
}

function saveAdminChats(chatIds) {
  fs.writeFileSync(adminChatsPath, JSON.stringify(chatIds, null, 2));
}

const bot = new TelegramBot(token, { polling: true });

// chatId -> language code. In-memory only; resets on restart.
const adminLang = new Map();
// chatIds that picked a language and are now expected to type the password.
const pendingAuth = new Set();

function getLang(chatId) {
  return adminLang.get(chatId) || "en";
}

function languageKeyboard() {
  return {
    reply_markup: {
      inline_keyboard: Object.entries(languageNames).map(([code, label]) => [
        { text: label, callback_data: `lang:${code}` },
      ]),
    },
  };
}

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const chats = loadAdminChats();

  if (chats.includes(chatId)) {
    bot.sendMessage(chatId, t("alreadyRegistered", getLang(chatId)));
    return;
  }

  bot.sendMessage(chatId, "🌐 English / O'zbekcha / Русский", languageKeyboard());
});

bot.on("callback_query", async (query) => {
  const chatId = query.message.chat.id;
  const data = query.data;

  if (data.startsWith("lang:")) {
    const lang = data.slice(5);
    adminLang.set(chatId, lang);
    pendingAuth.add(chatId);
    await bot.sendMessage(chatId, t("enterPassword", lang));
  }

  await bot.answerCallbackQuery(query.id);
});

bot.on("message", (msg) => {
  if (msg.text && msg.text.startsWith("/")) return;

  const chatId = msg.chat.id;
  const lang = getLang(chatId);
  const chats = loadAdminChats();

  if (chats.includes(chatId)) return; // already registered, nothing to do with plain text

  if (!pendingAuth.has(chatId)) {
    bot.sendMessage(chatId, "🌐 English / O'zbekcha / Русский", languageKeyboard());
    return;
  }

  if (msg.text && msg.text.trim() === password) {
    chats.push(chatId);
    saveAdminChats(chats);
    pendingAuth.delete(chatId);
    bot.sendMessage(chatId, t("accessGranted", lang));
  } else {
    bot.sendMessage(chatId, t("wrongPassword", lang));
  }
});

console.log("Gulru Bakery ADMIN bot is running...");
