const authService = require("../services/auth.service")

async function login(req, res, next) {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                error: "Email and password are required"
            })
        }

        const result = await authService.login(email, password)

        res.json({
            success: true,
            ...result
        })
    } catch (error) {
        error.status = 401
        next(error)
    }
}

async function selectCompany(req, res, next) {
    try {
        const { user_id, company_id } = req.body

        if (!user_id || !company_id) {
            return res.status(400).json({
                success: false,
                error: "user_id and company_id are required"
            })
        }

        const result = await authService.selectCompany(user_id, company_id)

        res.json({
            success: true,
            ...result
        })
    } catch (error) {
        error.status = 403
        next(error)
    }
}

module.exports = {
    login,
    selectCompany
}
