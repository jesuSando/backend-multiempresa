const { DataTypes } = require("sequelize")
const sequelize = require("../config/database")

module.exports = sequelize.define("RolePermission", {
    role_id: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true
    },
    permission_id: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true
    }
}, {
    tableName: "role_permissions",
    timestamps: false
})
