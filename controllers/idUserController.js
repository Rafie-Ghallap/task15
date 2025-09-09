const {usersData} = require("../models/users")

const user = async (req, res) => {
    try {
        const { id } = req.params;
        const getUser = await usersData.findById({_id:id});
        if(!getUser){
            return res.json("student not found");
        }

        return res.json(getUser);
        
    } catch (error) {
        return res.status(500).json({ message: "Error get user", error: error.message });
    }
    
}


module.exports = { user }