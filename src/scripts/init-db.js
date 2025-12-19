require("dotenv").config()
const mysql = require("mysql2/promise")

async function createDevDatabase() {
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

    console.log("Development database ready")
    await connection.end()
}

createDevDatabase().catch(err => {
    console.error("Error creating DB:", err)
    process.exit(1)
})
