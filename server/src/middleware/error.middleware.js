import { ZodError } from "zod"

export const errorMiddleware = (err,req,res,next)=>{


    console.log(err)
    let statusCode = err.statusCode 
    let errors = err.errors || []
    let message = err.message || "Internal server error"
       

    if(err instanceof ZodError){
        statusCode = 400,
        message = "validation error",
        errors = err.issues.map((issue)=>({
            field:issue.path.join("."),
            message:issue.message
        }))
         
    }
    return res.status(statusCode || 500).json({
        success:false,
        message,
        errors
    })

}