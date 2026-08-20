const fs = require("fs");
const path = require("path");
const TelegramBot = require("node-telegram-bot-api");

const adminChatsPath = path.join(__dirname, "admin-chats.json");

function loadAdminChats() {
  try {
    return JSON.parse(fs.readFileSync(adminChatsPath, "utf8"));
  } catch {
    return [];
  }
}

async function notifyAdmin(text) {
  const token = process.env.ADMIN_BOT_TOKEN;
  if (!token) {
    console.warn("ADMIN_BOT_TOKEN not set — skipping admin notification.");
    return;
  }

  const chatIds = loadAdminChats();
  if (!chatIds.length) {
    console.warn("No admin chats registered yet — skipping admin notification.");
    return;
  }

  const adminBot = new TelegramBot(token);
  for (const chatId of chatIds) {
    try {
      await adminBot.sendMessage(chatId, text);
    } catch (err) {
      console.error(`Failed to notify admin chat ${chatId}:`, err.message);
    }
  }
}

module.exports = { notifyAdmin };
