export const errorMiddleware = (err,req,res,next)=>{


    console.log(err)
    const statusCode = err.statusCode 

    return res.status(statusCode || 500).json({
        success:false,
        message:err.message || "Internal server error",
        error:err.errors||[]
    })

}