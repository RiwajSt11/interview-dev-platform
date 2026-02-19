const mongoose = require('mongoose')

const productSchema = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    type:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    quantity:{
        type:Number,
        required:true
    },
    vendor:{
        type:mongoose.SchemaTypes.ObjectId,
        ref:"user"
    }
})

module.exports = mongoose.model("product",productSchema)