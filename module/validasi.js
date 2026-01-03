function isOwner(userId) {
	const OWNERS = process.env.OWNER.split(",").map(id => Number(id.trim()));
	return OWNERS.includes(Number(userId));
}

module.exports = isOwner;
