const { DataTypes } = require("sequelize")
const sequelize = require("../config/database")

module.exports = sequelize.define("User", {
    id: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    name: DataTypes.STRING(150),
    email: DataTypes.STRING(150),
    password_hash: DataTypes.STRING,
    status: {
        type: DataTypes.STRING(20),
        defaultValue: "ACTIVE"
    },
    last_login_at: DataTypes.DATE,
    last_activity_at: DataTypes.DATE,
    token_version: {
        type: DataTypes.INTEGER,
        defaultValue: 1
    }
}, {
    tableName: "users",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at"
})
