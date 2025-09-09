const {usersData} = require("../models/users");
const bcrypt = require("bcrypt");

const resetPassword = async (req, res) => {
    try{
        const { newPassword,confirmPassword } = req.body;
    const  passwordResetToken= req.query.passwordResetToken;
  
    if (!newPassword || !confirmPassword || !passwordResetToken ) {
        return res.status(400).json({ message: "All fields are required" });
    }

    if (newPassword !== confirmPassword) {
        return res.status(400).json({ message: "Passwords do not match"});
    }

    if(newPassword.length < 8){
         return res.status(400).json({ message: "Password must be at least 8 characters long" });
    }
    const getUser = await usersData.findOne({ passwordResetToken });
    if (!getUser) {
        return res.status(400).json({ message: "Invalid password reset token"});
    }
    if (getUser.passwordResetTokenExpiry < Date.now()) {
        return res.status(400).json({ message: "Password reset token has expired"});
    }
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await usersData.updateOne({username:getUser.username},{password:hashedPassword, passwordResetToken:null,passwordResetTokenExpiry:null});
    return res.status(200).json({ message:"updute password successfull"})
    
    }catch(error){
        return res.status(500).json({ message: `"Error in resetPassword:"..${error.message}` });
    }

}

module.exports = {resetPassword}