const { DataTypes } = require("sequelize")
const sequelize = require("../config/database")

module.exports = sequelize.define("Notification", {
    id: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    type: DataTypes.STRING(50),
    title: DataTypes.STRING(255),
    body: DataTypes.TEXT,
    entity_type: DataTypes.STRING(50),
    entity_id: DataTypes.BIGINT.UNSIGNED,
    read_at: DataTypes.DATE
}, {
    tableName: "notifications",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false
})
