const express = require('express');
const { allStudent } = require("../controllers/allStudentController")
const { Student } = require("../controllers/idStudentController")
const { addStudent } = require("../controllers/addStudentController")
const { editStudent } = require("../controllers/editStudentController")
const{ deleteStudent } = require("../controllers/deleteStudentController")
const router = express.Router();

const { checkAuth } = require('../middleware/checkAuth');


router.get("/all",checkAuth,allStudent);
router.get("/student/:id",checkAuth,Student);
router.post("/add",checkAuth,addStudent);
router.post("/edit/:id",checkAuth,editStudent);
router.delete("/delete/:id",checkAuth,deleteStudent)
module.exports = router;
