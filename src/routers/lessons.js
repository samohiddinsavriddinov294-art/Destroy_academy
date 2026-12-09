import express from 'express'
import lessonController from '../controllers/lessons.js'
import middleware from "../middlewares/lessonValidation.js";
import authGuard from '../middlewares/auth.guard.js'
import roleGuard from '../middlewares/role.guard.js'

const router = express.Router()

router
    .post("/lessons",authGuard,roleGuard("teacher"),middleware.addLessonMiddle,lessonController.addLesson)
    .get('/lessons/:sectionId', authGuard,roleGuard('teacher', 'admin'), lessonController.getLessons)
    .patch("/lessons/:lessonId",authGuard,roleGuard("teacher", "admin"),middleware.updateLessonMiddle,lessonController.updateLesson)
    .delete("/lessons/:lessonId",authGuard,roleGuard("teacher", "admin"),lessonController.deleteLesson);

export default router