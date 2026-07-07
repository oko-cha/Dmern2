const express = require('express')
require("./DB/db")
const cors = require("cors")
const userModel = require('./UserModel/userModel')
const multer = require('multer')
const app = express()
const path = require("path")


// ── MULTER ───────────────────────────────────────
const Storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads')
    },
    filename: function (req, file, cb) {
        // ✅ lowercase path — was Path (capital) before
        cb(null, file.fieldname + Date.now() + path.extname(file.originalname))
    }
})

const upload = multer({ storage: Storage }).single("image")


// ── MIDDLEWARE ───────────────────────────────────
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static('uploads'))
app.use(cors())


// ── ROUTES ───────────────────────────────────────

app.get('/', (req, res) => {
    res.send("<h1>Server is running ✅</h1>")
})

// REGISTER pushes to this route
app.post('/upload', upload, async (req, res) => {
    try {
        console.log("Body:", req.body)   // check text is arriving
        console.log("File:", req.file)   // check file is arriving

        const data = {
            post: req.body.post,                          // ✅ matches schema field 'post'
            image: req.file ? req.file.filename : ""      // safe — works even if no image
        }

        await userModel.create(data)

        res.json({ message: 'Saved successfully ✅' })

    } catch (err) {
        console.log("ERROR:", err)
        res.status(500).json({ message: 'Something went wrong', error: err.message })
    }
})

// FEEDBACK reads from this route
app.get('/fetch', async (req, res) => {
    try {
        const data = await userModel.find()
        res.json(data)
    } catch (err) {
        console.log(err)
        res.status(500).json({ message: 'Could not get posts' })
    }
})


// ── START ─────────────────────────────────────────
const port = 5500
app.listen(port, () => {
    console.log(`Server running on port ${port} ✅`)
})