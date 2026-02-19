const express = require('express')
const isLoggedIn = require('../middlewares/loginHandler.middleware')
const { createProduct, readProducts, updateProduct, deleteProduct, readByUser } = require('../controllers/product.controller')
const validateSchema = require('../middlewares/validateSchema.middleware')
const {productSchema} = require('../validations/product.validation')
const authHandler = require('../middlewares/authHandler.middleware')
const router = express.Router()

router.post("/create",isLoggedIn,validateSchema(productSchema),authHandler("vendor"),createProduct)
router.get("/read",isLoggedIn,readProducts)
router.patch("/update/:id",isLoggedIn,authHandler("vendor"),updateProduct)
router.delete("/delete/:id",isLoggedIn,authHandler("vendor"),deleteProduct)

router.get("/user/:userid",isLoggedIn,readByUser)

module.exports = router