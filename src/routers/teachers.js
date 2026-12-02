import express from "express";
import teacherController from "../controllers/teachers.js";
import teacherMiddleware from "../middlewares/teacherValidations.js";

const router = express.Router();

router
  .post("/teachers",teacherMiddleware.teacherAddSchema,teacherController.addTeacher)
  .get("/teachers/all", teacherController.getAllTeachers)
  .delete('/teachers/:teacherId',teacherController.deleteTeacher)
  .put("/teachers/:teacherId",teacherMiddleware.updateTeacherSchema,teacherController.updateTeacher)


export default router;
