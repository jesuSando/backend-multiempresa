const { DataTypes } = require("sequelize")
const sequelize = require("../config/database")

module.exports = sequelize.define("CompanyUser", {
    user_id: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true
    },
    company_id: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true
    },
    role_id: {
        type: DataTypes.BIGINT.UNSIGNED,
        allowNull: false
    }
}, {
    tableName: "company_users",
    timestamps: false
})
