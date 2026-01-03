const broadcash = require("../module/bc.js");
const {
	setUserStep,
	getUserStep,
	clearUserStep
} = require("../module/Session.js");

module.exports = bot => {
	bot.on("message", async msg => {
		const chatId = msg.chat.id;
		const userId = msg.from.id;
		const UserStep = getUserStep();
		const input = msg.text?.trim();
		if (msg.forward_from_chat) {
    const chat = msg.forward_from_chat

    const info = `
🗒️ INFO USER
Nama  : <code>${chat.title}</code>
Tipe  : <code>${chat.type}</code>
ID    : <code>${chat.id}</code>
    `

    bot.sendMessage(chatId, info, { pars_mode: "HTML" })
  }
  
  broadcash.handleMessage(bot, msg)
	});
};
