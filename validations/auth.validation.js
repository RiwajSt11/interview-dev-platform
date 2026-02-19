const {z} = require('zod')

const registerSchema = z.object({
    username:z.string().min(5,"Username must be more than 5 letters").max(15,"Username must be less than 15 letters").regex(/^[a-zA-Z0-9_]+$/,"Username must be alphanumeric"),
    email:z.email("Email is invalid"),
    password:z.string().min(8,"Password must be more than 8 letters").regex(/[a-zA-Z]/,"Password must contain atleast one letter").regex(/[0-9]/,"Password must contain atleast one number").regex(/[^a-zA-Z0-9]/,"Password must contain atleast one speacial character")
})

const loginSchema = z.object({
    email:z.email("Email is invalid"),
    password:z.string().min(8,"Password must be more than 8 letters")
})
module.exports = {registerSchema,loginSchema}