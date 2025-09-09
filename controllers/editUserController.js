const {usersData} = require("../models/users")

const editUser = async (req, res) => {
    try {
        const { username, email } = req.body;
        const { id } = req.params;
        if(!id){
             return res.status(400).json({message : "Id is required"})
        }if(email || username){
            const checkUser = await usersData.findOne({ $or: [{ username: username }, { email: email }] }); // false
        if (checkUser) {
            if (checkUser.username === username) {
                return res.status(400).json({ message: "Username already exists" });
            } else if (checkUser.email === email) {
                return res.status(400).json({ message: "Email already exists" });
            }
        }
        }

        const getStudent = await usersData.findById({_id:id});
        if(!getStudent){
            return res.status(400).json({ message: "Username not found" });
        }
        
        await usersData.updateOne({_id:id},{username, email})
       
        return res.status(200).json({message:"Edit user successfull"})
        
    } catch (error) {
        return res.status(500).json({ message: "Error get user", error: error.message });
    }
    
}


module.exports = { editUser }