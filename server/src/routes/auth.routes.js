import express from 'express'
import { resgiter } from '../controller/auth.controller.js'

const router = express.Router()



router.post("/register",resgiter)
export default router