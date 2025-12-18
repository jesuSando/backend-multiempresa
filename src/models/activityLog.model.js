const { DataTypes } = require("sequelize")
const sequelize = require("../config/database")

module.exports = sequelize.define("ActivityLog", {
    id: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    action: DataTypes.STRING(100),
    entity_type: DataTypes.STRING(50),
    entity_id: DataTypes.BIGINT.UNSIGNED,
    metadata: DataTypes.JSON
}, {
    tableName: "activity_logs",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false
})
