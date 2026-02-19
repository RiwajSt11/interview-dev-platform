require('dotenv').config()
const express = require('express')
const errorHandler = require('./middlewares/error.middleware')
const app = express()
const cookieParser = require('cookie-parser')

const authRoutes = require('./routes/auth.routes')
const productRoutes = require('./routes/product.routes')

app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use("/",authRoutes)
app.use("/product",productRoutes)

app.use(errorHandler)

module.exports = app