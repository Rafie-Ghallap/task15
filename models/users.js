const mongoose = require('mongoose');


const users = new mongoose.Schema({
    username : {
        type : String,
        required : true
    },
    password : {
        type : String,
        required : true
    },
    email : {
        type : String,
        required : true
    },
    role : {
        type : String,
        enum : ['user', 'admin'],
        default: "user" 
    },
    passwordResetToken:{
        type: String,
        default: null
    },
    passwordResetTokenExpiry:{
        type: Date,
        default: null
    },
    otp:{
        type: String,
        default: null
    },
    otpExpiry:{
        type: Date,
        default: null
    },
    enableOtp:{
        type:Boolean,
        default:true
    }
})


const usersData = mongoose.model('users', users)
module.exports = {usersData}