const { usersData } = require('../models/users');
const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({ message: "Email is required" });
        }

        const getUser = await usersData.findOne({ email });
        if (!getUser) {
            return res.status(404).json({ message: "User not found" });
        }
        getUser.passwordResetToken = Math.floor(100000 + Math.random() * 900000).toString();
        getUser.passwordResetTokenExpiry = Date.now() + 5 * 60 * 1000; 
        await getUser.save(); 
        return res.json({message:""});


    } catch (error) {
       
        return res.status(500).json({ message: "Internal server error"});
    }


}
module.exports = { forgotPassword }