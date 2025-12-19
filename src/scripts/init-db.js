require("dotenv").config()
const mysql = require("mysql2/promise")

async function createDatabase() {
    if (process.env.NODE_ENV !== "development") {
        console.error("DB init is disabled outside development")
        process.exit(1)
    }
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD
        })

        const dbName = process.env.DB_NAME

        console.log("Creating database...")

        await connection.query(`
            CREATE DATABASE IF NOT EXISTS \`${dbName}\`
            CHARACTER SET utf8mb4
            COLLATE utf8mb4_unicode_ci
        `)

        console.log("Database ready")
        await connection.end()
    } catch (error) {
        console.error("Error creating DB:", error)
        process.exit(1)
    }

}

createDatabase();
