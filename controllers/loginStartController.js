const { usersData } = require('../models/users');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const loginStart = async(req,res) => {
    try {
        const {usernameOrEmail, password} = req.body;
        if (!usernameOrEmail || !password){
            return res.status(400).json({message : "All inputs are required"})
        }
        const getUser = await usersData.findOne({$or : [{email : usernameOrEmail}, {username : usernameOrEmail}]}) // {}
        if (!getUser){
            return res.status(400).json({message : "Invalid username or email"})
        }
        const comparePassword = await bcrypt.compare(password, getUser.password)
        if (!comparePassword){
            return res.status(400).json({message : "Invalid password"})
        }
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpiry = Date.now() + 5 * 60 * 1000;
        await usersData.updateOne(
            { username: getUser.username },
            { otp, otpExpiry }
        );
        return res.status(200).json({ message: "OTP sent successfully"});

    } 
    catch (error) {
        console.log(error)
    }
    
}


module.exports = {loginStart}