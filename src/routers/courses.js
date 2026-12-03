import express from "express";
import courseController from "../controllers/courses.js";
import middleware from '../middlewares/courseValidations.js'
import authGuard from "../middlewares/auth.guard.js";
import roleGuard from "../middlewares/role.guard.js";

const router = express.Router();

router
    .get('/courses/all',authGuard,roleGuard('admin'),courseController.getAllCourses)
    .post('/courses',authGuard,roleGuard('teacher'),middleware.createCourseMiddle,courseController.addCourse)
    .patch("/courses/:courseId",authGuard,roleGuard("admin", "teacher"),middleware.updateCourseMiddle,courseController.updateCourse)
    .delete('/courses/:courseId',authGuard,roleGuard('admin', 'teacher'), courseController.deleteCourse)

export default router
