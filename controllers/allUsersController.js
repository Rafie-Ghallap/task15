const {usersData} = require("../models/users")

const allUsers = async (req, res) => {
    try {
        const getUsers = await usersData.find();
        if(!getUsers){
            return res.status(400).json("users not found");
        }

        return res.status(200).json(getUsers);
        
    } catch (error) {
        return res.status(500).json({ message: "Error get users", error: error.message });
    }
    
}


module.exports = { allUsers }