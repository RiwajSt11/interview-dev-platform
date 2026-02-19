const express = require('express')
const { registerUser, loginUser, logoutUser } = require('../controllers/auth.controller')
const isLoggedIn = require('../middlewares/loginHandler.middleware')
const validateSchema = require('../middlewares/validateSchema.middleware')
const { loginSchema, registerSchema } = require('../validations/auth.validation')
const router = express.Router()

router.post("/register",validateSchema(registerSchema),registerUser)
router.post("/login",validateSchema(loginSchema),loginUser)
router.get("/logout",isLoggedIn,logoutUser)

module.exports = router