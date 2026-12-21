import express from 'express'
import morgan from 'morgan'
import helmet from 'helmet'
import authRoutes from '../routes/auth.routes.js'
import userRoutes from '../routes/user.routes.js'
import cookieParser from 'cookie-parser'
import { errorMiddleware } from '../middleware/error.middleware.js'
const app = express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use(cookieParser())
app.use(morgan("dev"))
app.use(helmet())


app.get('/api/health',(req,res)=>{
    res.status(200).json({
        success:true,
        message:"api is running"
    })
})

app.use("/api/auth",authRoutes)
app.use("/api/users",userRoutes)
 
app.use(errorMiddleware)

export default app