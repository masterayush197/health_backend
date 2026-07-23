const express = require("express")
const router = express.Router();


const { register, login, profile, logout } = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");
const { registerValidation, validate } = require("../middleware/validationMiddleware");

router.post("/register",registerValidation,validate,register)
router.post("/login",login)
router.get("/profile",authMiddleware,profile)
router.get("/logout",logout)

module.exports=router;