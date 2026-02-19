const userModel = require("../models/userModel")

module.exports.editUser = asyncHandler(async(req,res)=>{
    const id = req.params.id
    const user = await userModel.findByIdAndUpdate(id,{req,body},{new:true,runValidators:true})
    
    if(!user){
        res.status(StatusCodes.BAD_REQUEST)
        throw new Error("User not found")
    }
    res.status(StatusCodes.OK).json({
        success:true,
        message:"User updated successfully",
        data:user
    })
})

module.exports.deleteUser = asyncHandler(async(req,res)=>{
    const id = req.params.id
    const user = await userModel.findByIdAndDelete(id)
    if(!user){
        res.status(StatusCodes.BAD_REQUEST)
        throw new Error("User not found")
    }
    res.status(StatusCodes.OK).json({
        success:true,
        message:"User deleted successfully",
        data:user
    })
})