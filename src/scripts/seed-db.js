require("dotenv").config()
const bcrypt = require("bcrypt")
const {
    sequelize,
    User,
    Company,
    Role,
    CompanyUser
} = require("../models")

async function seedDevelopment() {
    if (process.env.NODE_ENV !== "development") {
        console.error("Seed is disabled outside development")
        process.exit(1)
    }

    try {
        await sequelize.authenticate()
        console.log("DB connected")

        // =========================
        // Roles
        // =========================
        const [adminRole] = await Role.findOrCreate({
            where: { name: "admin" },
            defaults: { description: "Administrator" }
        })

        // =========================
        // Company
        // =========================
        const [company] = await Company.findOrCreate({
            where: { name: "Demo Company" }
        })

        // =========================
        // User
        // =========================
        const passwordHash = await bcrypt.hash("admin123", 10)

        const [user] = await User.findOrCreate({
            where: { email: "admin@demo.com" },
            defaults: {
                name: "Admin Demo",
                password_hash: passwordHash,
                status: "ACTIVE"
            }
        })

        // =========================
        // CompanyUser
        // =========================
        await CompanyUser.findOrCreate({
            where: {
                user_id: user.id,
                company_id: company.id
            },
            defaults: {
                role_id: adminRole.id
            }
        })

        console.log("Seed completed")

        process.exit(0)
    } catch (error) {
        console.error("Seed error:", error)
        process.exit(1)
    }
}

seedDevelopment()
