import express from 'express'
import lessonController from '../controllers/lessons.js'
import authGuard from '../middlewares/auth.guard.js'
import roleGuard from '../middlewares/role.guard.js'

const router = express.Router()

router
    .post('/lessons', authGuard,roleGuard('teacher'), lessonController.addLesson)


export default router