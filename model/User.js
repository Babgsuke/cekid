const db = require("../config/db.js");
const { DataTypes } = require('sequelize')

const user = db.define("user", {
  user_id: {
    type: DataTypes.BIGINT,
    allowNull: false,
    primaryKey: true
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: "uknow"
  }
}, {
  id: false,
})

module.exports = user;