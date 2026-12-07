import express from "express";
import teacherController from "../controllers/teachers.js";
import teacherMiddleware from "../middlewares/teacherValidations.js";
import authGuard from "../middlewares/auth.guard.js";
import roleGuard from "../middlewares/role.guard.js";

const router = express.Router();

router
  .post("/teachers",authGuard,roleGuard('admin'),teacherMiddleware.teacherAddSchema,teacherController.addTeacher)
  .get("/teachers/all",authGuard,roleGuard('admin'), teacherController.getAllTeachers)
  .get('/teachers/courses/my', authGuard,roleGuard('teacher'), teacherController.myCourses)
  .delete('/teachers/:teacherId',teacherController.deleteTeacher)
  .put("/teachers/:teacherId",teacherMiddleware.updateTeacherSchema,teacherController.updateTeacher)


export default router;
