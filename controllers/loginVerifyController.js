const { usersData } = require("../models/users");
const jwt = require('jsonwebtoken');


const loginVerify = async (req, res) => {
  try {
    const { username, otp } = req.body;
    if (!username || !otp) {
      return res.status(400).json({ message: "Username and OTP are required" });
    }

    const getUser = await usersData.findOne({ username });
    if (!getUser) {
      return res.status(404).json({ message: "User not found" });
    }

    if (getUser.otp !== otp) {
      return res.status(401).json({ message: "Invalid OTP" });
    }

    if (getUser.otpExpiry < Date.now()) {
      return res.status(401).json({ message: "OTP expired" });
    }
    await usersData.updateOne({ username }, { otp: null, otpExpiry: null });

    const token = jwt.sign({username:getUser.username, email: getUser.email, role : getUser.role},  process.env.JWT_SECRET, { expiresIn: "1m" });
    req.session.token = token;
    return res.json({message : 'login done'})

  } catch (error) {
    return res.status(500).json({ message: error.message});
  }
};

module.exports = { loginVerify };
