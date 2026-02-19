const userModel = require("../models/userModel")
const {StatusCodes} = require('http-status-codes')
const asyncHandler = require('express-async-handler')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

module.exports.registerUser = asyncHandler(async(req,res)=>{
    const {username,email,password} = req.body
    let user = await userModel.findOne({email})
    if(user){
        res.status(StatusCodes.BAD_GATEWAY)
        throw new Error("User already exists")
    }
    const hashedPassword = await bcrypt.hash(password,10)
    user = await userModel.create({
        username,
        email,
        password:hashedPassword
    })
    res.status(StatusCodes.CREATED).json({
        success:true,
        message:"User created Successfully",
        data:user
    })
})

module.exports.loginUser = asyncHandler(async(req,res)=>{
    const {email,password} = req.body
    let user = await userModel.findOne({email})
    if(!user){
        res.status(StatusCodes.NOT_FOUND)
        throw new Error("User not found")
    }

    const isMatch = await bcrypt.compare(password,user.password)
    if(!isMatch){
        res.status(StatusCodes.UNAUTHORIZED)
        throw new Error("Invalid Credentials")
    }

    const token = jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET,{expiresIn:'1h'})
    res.cookie("token",token)
    res.status(StatusCodes.OK).json({
        success:true,
        message:"User logged in successfully"
    })
})

module.exports.logoutUser = asyncHandler(async(req,res)=>{
    res.cookie("token","")
    res.status(StatusCodes.OK).json({
        success:true,
        message:"User logged out successfully"
    })
})