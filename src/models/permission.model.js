const { DataTypes } = require("sequelize")
const sequelize = require("../config/database")

module.exports = sequelize.define("Permission", {
    id: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    code: DataTypes.STRING(100),
    description: DataTypes.STRING(255)
}, {
    tableName: "permissions",
    timestamps: false
})
