const mongoose = require('mongoose')

const userSchema = mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:["user","admin","vendor"],
        default:"user"
    },
    products:[{
        type:mongoose.SchemaTypes.ObjectId,
        ref:"product"
    }]
})

module.exports = mongoose.model("user",userSchema)