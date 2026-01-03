const createUser = require("../module/createUser.js");
const isOwner = require("../module/validasi.js");
const {
	setUserStep,
	getUserStep,
	clearUserStep
} = require("../module/Session.js");
const broadcash = require("../module/bc.js");
const { countUsers, countUsersThisMonth } = require("../module/Statistik.js");
module.exports = bot => {
	const UserStep = getUserStep();
	bot.onText(/\/start/, async msg => {
		const userId = msg.from.id;
		const chatId = msg.chat.id;
		const name = msg.from.first_name || "undefined";
		const username = msg.from.username
			? `@${msg.from.username}`
			: "Anda belum membuat username";
		await createUser(userId, username);
		bot.sendMessage(
			chatId,
			`🧍 <b>Info Pengguna:</b>\n
🆔 ID: <code>${userId}</code>
👤 Nama: ${name}
📛 Username: ${username}`,
			{
				parse_mode: "HTML"
			}
		);
	});

	bot.onText(/\/bc/, async msg => {
		const userId = msg.from.id;
		const chatId = msg.chat.id;
		if (!isOwner(userId)) {
			bot.sendMessage(chatId, "Anda tidak memiliki akses!");
			return;
		}
		broadcash.start(bot, userId)
	});
	bot.onText(/\/statistik/, async msg => {
		const userId = msg.from.id;
		const chatId = msg.chat.id;
		if (!isOwner(userId)) {
			bot.sendMessage(chatId, "Anda tidak memiliki akses!");
			return;
		}
		const countUser = await countUsers();
		const countUsersThisMont = await countUsersThisMonth();

		const message = `📊 Statistik Bot Saat Ini

👥 Total pengguna: ${countUser}
🗓️ Pengguna baru bulan ini: ${countUsersThisMont}

Terima kasih sudah menggunakan bot ini 💙`;
  bot.sendMessage(chatId, message)
	});
};
