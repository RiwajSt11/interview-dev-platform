const asyncHandler = require("express-async-handler")
const { StatusCodes } = require("http-status-codes")
const jwt = require('jsonwebtoken')

const isLoggedIn = asyncHandler((req,res,next) =>{
    if(req.cookies.token === ""){
        res.status(StatusCodes.BAD_REQUEST)
        throw new Error("You are not logged in")
    }
    const data = jwt.verify(req.cookies.token,process.env.JWT_SECRET)
    req.user = data
    next()
})

module.exports = isLoggedIn