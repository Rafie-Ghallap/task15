const express = require('express');
const { allUsers } = require("../controllers/allUsersController")
const { user } = require("../controllers/idUserController")
const { editUser } = require("../controllers/editUserController")
const{ deleteUser } = require("../controllers/deleteUserController")
const router = express.Router();
const { checkAuth } = require('../middleware/checkAuth');



router.get("/all",checkAuth,allUsers);
router.get("/user/:id",checkAuth,user);
router.post("/edit/:id",checkAuth,editUser);
router.delete("/delete/:id",checkAuth,deleteUser)


module.exports = router;