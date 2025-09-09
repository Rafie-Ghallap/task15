const express = require('express');
const {loginStart} = require('../controllers/loginStartController');
const {register} = require('../controllers/registerController');
const {logout} = require('../controllers/logoutController');
const {forgotPassword} = require('../controllers/forgotPasswordController');
const{ loginVerify } = require("../controllers/loginVerifyController")
const{ resetPassword } = require("../controllers/resetPasswordController")
const router = express.Router();

router.post('/login/start', loginStart);
router.post("/login/verify",loginVerify)
router.post('/register', register);
router.post('/logout', logout);
router.post("/forgot-password",forgotPassword)
router.post("/reset-password",resetPassword);




module.exports = router