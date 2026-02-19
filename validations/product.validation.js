const {z} = require('zod')

const productSchema = z.object({
    name:z.string().min(2,"Name should be more than 2 letters").max(20,"Name should be less than 20 letters"),
    type:z.string().min(2,"Type should be more than 2 letters").max(20,"Type should be less than 20 letters"),
    price:z.coerce.number().min(10,"Price must be more than 10"),
    quantity:z.coerce.number().min(1,"Quantity must be atleast 1")
})

module.exports = {productSchema}