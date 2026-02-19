const asyncHandler = require("express-async-handler")
const { StatusCodes } = require("http-status-codes")

const validateSchema = (schema)=>asyncHandler((req,res,next)=>{
    const result = schema.safeParse(req.body)
    if(!result.success){
        res.status(StatusCodes.BAD_REQUEST)
        throw new Error(result.error.message)
    }

    req.body = result.data
    next()
})

module.exports = validateSchema
