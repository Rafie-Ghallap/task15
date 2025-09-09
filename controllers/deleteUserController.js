const { usersData } = require("../models/users");
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    if(!id){
        return res.status(400).json({message:"id is required"})
    }

    await usersData.deleteOne({_id:id});
    return res.status(200).json({message:"delete successfull"});
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
module.exports = { deleteUser };
