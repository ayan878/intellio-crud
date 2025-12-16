import express from "express";
import createaStudentController from "../controller/createaStudentController.js";
import getAllStudentController from "../controller/getAllStudentController.js";
import updateStudentController from "../controller/updateStudentController.js";
import deleteStudentController from "../controller/deleteStudentController.js";
const router = express.Router();

router.post("/studentDetails", createaStudentController);
router.get("/students", getAllStudentController);
router.put("/updateStudentdetails/:id", updateStudentController);
router.delete("/deleteStudentdetails/:id", deleteStudentController);

export default router;
