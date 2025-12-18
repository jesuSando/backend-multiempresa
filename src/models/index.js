const sequelize = require("../config/database")

const User = require("./user.model")
const Company = require("./company.model")
const Role = require("./role.model")
const Permission = require("./permission.model")
const CompanyUser = require("./companyUser.model")
const RolePermission = require("./rolePermission.model")
const ActivityLog = require("./activityLog.model")
const Notification = require("./notification.model")

User.belongsToMany(Company, { through: CompanyUser, foreignKey: "user_id" })
Company.belongsToMany(User, { through: CompanyUser, foreignKey: "company_id" })

Role.hasMany(CompanyUser, { foreignKey: "role_id" })
CompanyUser.belongsTo(Role, { foreignKey: "role_id" })

Role.belongsToMany(Permission, {
    through: RolePermission,
    foreignKey: "role_id"
})

Permission.belongsToMany(Role, {
    through: RolePermission,
    foreignKey: "permission_id"
})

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
