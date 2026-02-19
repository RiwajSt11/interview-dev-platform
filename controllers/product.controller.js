const asyncHandler = require('express-async-handler')
const productModel = require('../models/productModel')
const userModel = require('../models/userModel')
const { StatusCodes } = require('http-status-codes')

module.exports.createProduct = asyncHandler(async(req,res)=>{
    const {name,price,quantity,type} = req.body

    const user = await userModel.findOne({_id:req.user.id})

    const product = await productModel.create({
        name,
        price,
        quantity,
        type,
        vendor:user
    })

    user.products.push(product)
    await user.save()
    
    res.status(StatusCodes.CREATED).json({
        success:true,
        message:"Product created successfully",
        data:product
    })
})

module.exports.readProducts = asyncHandler(async(req,res)=>{

    const page = req.query.page
    const skip = (page - 1) * 5

    const filter = {...req.query}
    delete filter.page

    const products = await productModel.find(filter).skip(skip).limit(5)

    if(!products){
        res.status(StatusCodes.BAD_GATEWAY)
        throw new Error("No products available")
    }

    res.status(StatusCodes.OK).json({
        success:true,
        message:"Products list available below",
        data:products
    })
})

module.exports.updateProduct = asyncHandler(async(req,res)=>{
    const id = req.params.id
    const product = await productModel.findByIdAndUpdate(id,{req,body},{new:true,runValidators:true})
   
    if(!product){
        res.status(StatusCodes.BAD_REQUEST)
        throw new Error("Product not found")
    }
    res.status(StatusCodes.OK).json({
        success:true,
        message:"Product updated successfully",
        data:product
    })
})

module.exports.deleteProduct = asyncHandler(async(req,res)=>{
    const id = req.params.id
    const product = await productModel.findByIdAndDelete(id)
    if(!product){
        res.status(StatusCodes.BAD_REQUEST)
        throw new Error("Product not found")
    }
    const user = await userModel.findById(req.user.id)
    const index = user.products.indexOf(id)
    user.products.slice(index,1)
    await user.save()
    res.status(StatusCodes.OK).json({
        success:true,
        message:"Product deleted successfully",
        data:product
    })
})

module.exports.readByUser = asyncHandler(async(req,res)=>{
    const userId = req.params.userid
    const products = await productModel.find({vendor:userId})
    res.status(StatusCodes.OK).json({
        success:true,
        message:"Products of the given user",
        data:products
    })
})