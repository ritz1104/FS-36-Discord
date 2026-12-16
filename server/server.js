import app from "./src/app/app.js";
import dotenv from 'dotenv'
dotenv.config()
import { connectDB } from "./src/config/db.config.js";

connectDB()

app.listen(process.env.PORT || 5000,()=>{
    console.log("server is running")
})