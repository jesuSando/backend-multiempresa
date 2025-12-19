const sequelize = require("../config/database")

const User = require("./user.model")
const Company = require("./company.model")
const Role = require("./role.model")
const Permission = require("./permission.model")
const CompanyUser = require("./companyUser.model")
const RolePermission = require("./rolePermission.model")
const ActivityLog = require("./activityLog.model")
const Notification = require("./notification.model")

User.belongsToMany(Company, {
    through: CompanyUser,
    foreignKey: "user_id",
    otherKey: "company_id"
})
Company.belongsToMany(User, {
    through: CompanyUser,
    foreignKey: "company_id",
    otherKey: "user_id"
})

User.hasMany(CompanyUser, { foreignKey: "user_id" })
CompanyUser.belongsTo(User, { foreignKey: "user_id" })

Company.hasMany(CompanyUser, { foreignKey: "company_id" })
CompanyUser.belongsTo(Company, { foreignKey: "company_id" })

CompanyUser.belongsTo(Role, { foreignKey: "role_id" })
Role.hasMany(CompanyUser, { foreignKey: "role_id" })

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
