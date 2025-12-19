require("dotenv").config()
const { sequelize } = require("../models")


// sync()	                ==  crea tablas si no existen
// sync({ force: true })	==  borra y recrea
// sync({ alter: true })	==  altera tablas
// sync({ alter: false })	==  solo crea faltantes

async function syncDatabase() {
    if (process.env.NODE_ENV !== "development") {
      console.error("DB sync is disabled outside development")
      process.exit(1)
    }
  
    try {
      await sequelize.authenticate()
      console.log("DB connected")
  
      await sequelize.sync({ alter: false })
  
      console.log("Models synchronized")
      process.exit(0)
    } catch (error) {
      console.error("Sync error:", error)
      process.exit(1)
    }
  }
syncDatabase()
