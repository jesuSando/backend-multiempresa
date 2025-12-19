const bcrypt = require("bcrypt")
const { User, CompanyUser, Company, Role } = require("../models")
const { signToken } = require("../utils/jwt")

async function login(email, password) {
    const user = await User.findOne({
        where: { email },
        include: [{
            model: Company,
            through: {
                attributes: []
            },
            include: [{
                model: Role
            }]
        }]
    })

    if (!user) {
        throw new Error("Invalid credentials")
    }

    if (user.status !== "ACTIVE") {
        throw new Error("User is not active")
    }

    const validPassword = await bcrypt.compare(password, user.password_hash)
    if (!validPassword) {
        throw new Error("Invalid credentials")
    }

    const companies = user.Companies.map(company => ({
        id: company.id,
        name: company.name,
        role: company.Role.name
    }))

    if (companies.length === 0) {
        throw new Error("User has no companies assigned")
    }

    return {
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        },
        companies
    }
}

async function selectCompany(userId, companyId) {
    const relation = await CompanyUser.findOne({
        where: {
            user_id: userId,
            company_id: companyId
        },
        include: [Role, Company, User]
    })

    if (!relation) {
        throw new Error("User does not belong to this company")
    }

    const tokenPayload = {
        sub: relation.user_id,
        company_id: relation.company_id,
        role: relation.Role.name,
        token_version: relation.User.token_version
    }

    const token = signToken(tokenPayload)

    return {
        token,
        company: {
            id: relation.Company.id,
            name: relation.Company.name
        },
        role: relation.Role.name
    }
}

module.exports = {
    login,
    selectCompany
}
