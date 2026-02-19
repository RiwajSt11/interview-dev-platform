const asyncHandler = require('express-async-handler')
const { StatusCodes } = require('http-status-codes')

const authorizeRoles = (...roles) => {
    return asyncHandler((req,res,next)=>{
        if(!roles.includes(req.user.role)){
            res.status(StatusCodes.FORBIDDEN)
            throw new Error("You don't have permission to access this resource.")
        }
        next()
    })
}

module.exports = authorizeRoles