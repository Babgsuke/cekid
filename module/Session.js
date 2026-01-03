const fs = require("fs");

const FILE_PATH = "./storage.json";

// Data utama yang disimpan
let data = {
	userStep: {},
	userData: {},
	lastMesage_id: {}
};

// 🔹 Fungsi untuk memuat data dari file
function loadStorage() {
	if (fs.existsSync(FILE_PATH)) {
		try {
			const raw = fs.readFileSync(FILE_PATH);
			data = JSON.parse(raw);
			console.log("✅ Storage berhasil dimuat dari file.");
		} catch (err) {
			console.error("⚠️ Gagal membaca storage.json:", err);
		}
	} else {
		console.log("ℹ️ Tidak ada file storage.json, membuat baru nanti.");
	}
}

// 🔹 Fungsi untuk menyimpan data ke file
function saveStorage() {
	try {
		fs.writeFileSync(FILE_PATH, JSON.stringify(data, null, 2));
		console.log("💾 Storage berhasil disimpan.");
	} catch (err) {
		console.error("❌ Gagal menyimpan storage.json:", err);
	}
}

// 🔹 Getter dan Setter agar mudah digunakan
function setUserStep(userId, step) {
	data.userStep[userId] = step;
	saveStorage();
}


function getUserStep() {
	return data.userStep || null;
}

function clearUserStep(userId) {
	delete data.userStep[userId];
	saveStorage();
}

module.exports = {
	loadStorage,
	saveStorage,
	setUserStep,
	getUserStep,
	clearUserStep,
};
