const TelegramBot = require("node-telegram-bot-api");
const { loadStorage } = require("./module/Session.js");
require("dotenv").config();
const botOntext = require("./Handler/TextHandler.js");
const botOnMessage = require("./Handler/MessageHandler.js");
const db = require("./config/db.js");
db.sync();

const token = process.env.api;
const bot = new TelegramBot(token, { polling: true });
loadStorage()
botOntext(bot);
botOnMessage(bot);
