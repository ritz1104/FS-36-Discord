import express from 'express'
import morgan from 'morgan'
import helmet from 'helmet'

 
const app = express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use(morgan("dev"))
app.use(helmet())


app.get('/api/health',(req,res)=>{
    res.status(200).json({
        success:true,
        message:"api is running"
    })
})
 
export default app