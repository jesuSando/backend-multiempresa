const express = require("express")
const cors = require("cors")
const helmet = require("helmet")

const app = express()

app.use(helmet())

const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(",") || []

app.use(cors({
    origin(origin, callback) {
        if (!origin) return callback(null, true)

        if (!allowedOrigins.includes(origin)) {
            return callback(new Error(`Origin ${origin} not allowed by CORS`))
        }

        return callback(null, true)
    },
    credentials: true
}))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        timestamp: new Date().toISOString()
    })
})

// app.use("/api/auth", require("./routes/auth.routes"))

app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: "Route not found",
        path: req.path
    })
})

app.use((err, req, res, next) => {
    console.error(err)
    res.status(500).json({
        success: false,
        error: err.message || "Internal server error"
    })
})

module.exports = app
