
const errorHandler = (err,req,res,next)=>{
    const statusCode = res.statusCode
    
    res.status(statusCode).json({
        success:false,
        message:err.message
    })
}

module.exports = errorHandler