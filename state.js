// Persists chat language, carts, and in-progress checkout state to state.json
// so a bot restart doesn't wipe customers' progress.
const fs = require("fs");
const path = require("path");

const STATE_PATH = path.join(__dirname, "state.json");

function loadState() {
  try {
    const raw = JSON.parse(fs.readFileSync(STATE_PATH, "utf8"));
    return {
      lang: raw.lang || {},
      carts: raw.carts || {},
      orderState: raw.orderState || {},
    };
  } catch {
    return { lang: {}, carts: {}, orderState: {} };
  }
}

const state = loadState();

function persist() {
  fs.writeFileSync(STATE_PATH, JSON.stringify(state, null, 2));
}

function getLang(chatId) {
  return state.lang[chatId] || "en";
}

function setLang(chatId, lang) {
  state.lang[chatId] = lang;
  persist();
}

function addItem(chatId, slug) {
  const cart = state.carts[chatId] || (state.carts[chatId] = {});
  cart[slug] = (cart[slug] || 0) + 1;
  persist();
}

function removeItem(chatId, slug) {
  const cart = state.carts[chatId];
  if (!cart || !cart[slug]) return;
  if (cart[slug] <= 1) delete cart[slug];
  else cart[slug] -= 1;
  if (Object.keys(cart).length === 0) delete state.carts[chatId];
  persist();
}

function getCartEntries(chatId) {
  const cart = state.carts[chatId] || {};
  return Object.entries(cart).map(([slug, qty]) => ({ slug, qty }));
}

function clearCart(chatId) {
  delete state.carts[chatId];
  persist();
}

function getOrderState(chatId) {
  return state.orderState[chatId];
}

function setOrderState(chatId, orderState) {
  state.orderState[chatId] = orderState;
  persist();
}

function clearOrderState(chatId) {
  delete state.orderState[chatId];
  persist();
}

module.exports = {
  getLang,
  setLang,
  addItem,
  removeItem,
  getCartEntries,
  clearCart,
  getOrderState,
  setOrderState,
  clearOrderState,
};
