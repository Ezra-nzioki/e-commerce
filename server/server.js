import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import connectDB from './config/db.js'
import router from './routes/routes.js'

dotenv.config()

const app = express()

const port = process.env.PORT || 3000

app.use(express.json())
app.use(cors())
app.use('/api',router)

app.get('/', (req, res) => res.send('Hello World!'))

app.post('/', (req, res) => {
    console.log(req.body)
    res.json({ success: true })
})

//db connection

connectDB()

app.listen(port, () => console.log(`Example app listening at http://localhost:3000`))