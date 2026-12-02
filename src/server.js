import express from 'express'
import { config } from 'dotenv'
import appRouter from './routers/index.js'
import fileUpload from 'express-fileupload'
import { error } from 'three'
import fs from 'fs'
import { join } from 'path'
config()



const app = express()
app.use(express.json())
app.use(fileUpload())
app.use(appRouter)

app.use((error, req, res, next) => {
    if (error.status < 500) {
        return res.status(error.status).json({
            status: error.status,
            message: error.message
        })
    } else {
        fs.appendFileSync(
            join(process.cwd(), 'src', 'logs', 'logger.txt'),
            `[${new Date().toLocaleString()}_${req.method}_${req.url}_${error.name}_${error.message}]\n`
        )
        return res.status(error.status || 500).json({
            status: error.status || 500,
            message: 'Internal server error!'
        })
    }
})


app.listen(process.env.PORT, () => console.log('Server is running on ' + process.env.PORT))