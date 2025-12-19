const express = require("express")
const router = express.Router()

const authController = require("../controllers/auth.controller")

router.post("/login", authController.login)
router.post("/select-company", authController.selectCompany)

module.exports = router
