const { DataTypes } = require("sequelize")
const sequelize = require("../config/database")

module.exports = sequelize.define("Role", {
    id: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    name: DataTypes.STRING(50),
    description: DataTypes.STRING(255)
}, {
    tableName: "roles",
    timestamps: false
})
