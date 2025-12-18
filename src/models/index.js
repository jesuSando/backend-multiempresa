const sequelize = require("../config/database")

const User = require("./User")
const Company = require("./Company")
const Role = require("./Role")
const Permission = require("./Permission")
const CompanyUser = require("./CompanyUser")
const RolePermission = require("./RolePermission")
const ActivityLog = require("./ActivityLog")
const Notification = require("./Notification")

// =========================
// RELACIONES
// =========================

// User <-> Company (con rol)
User.belongsToMany(Company, {
    through: CompanyUser,
    foreignKey: "user_id"
})

Company.belongsToMany(User, {
    through: CompanyUser,
    foreignKey: "company_id"
})

Role.hasMany(CompanyUser, { foreignKey: "role_id" })
CompanyUser.belongsTo(Role, { foreignKey: "role_id" })

// Roles <-> Permissions
Role.belongsToMany(Permission, {
    through: RolePermission,
    foreignKey: "role_id"
})

Permission.belongsToMany(Role, {
    through: RolePermission,
    foreignKey: "permission_id"
})

// Activity / Notifications
User.hasMany(ActivityLog, { foreignKey: "user_id" })
Company.hasMany(ActivityLog, { foreignKey: "company_id" })

User.hasMany(Notification, { foreignKey: "user_id" })
Company.hasMany(Notification, { foreignKey: "company_id" })

module.exports = {
    sequelize,
    User,
    Company,
    Role,
    Permission,
    CompanyUser,
    RolePermission,
    ActivityLog,
    Notification
}
