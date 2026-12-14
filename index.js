index.jsconst TelegramBot = require('node-telegram-bot-api');
const token = '9207520613:AAEhxZgKIsBBhUpBz0iML4tK7SQAeu2hhDI';

const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "Welcome! Your bot is connected.");
});
