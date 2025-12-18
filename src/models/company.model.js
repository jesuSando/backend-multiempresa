const { DataTypes } = require("sequelize")
const sequelize = require("../config/database")

module.exports = sequelize.define("Company", {
    id: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    name: DataTypes.STRING(150),
    status: {
        type: DataTypes.STRING(20),
        defaultValue: "ACTIVE"
    }
}, {
    tableName: "companies",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at"
})
