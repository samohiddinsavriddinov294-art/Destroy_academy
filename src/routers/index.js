import adminRoter from './admins.js';
import teacherRouter from './teachers.js';
import categoryRouter from './categories.js';
import courseRouter from './courses.js';
import authRouter from './auth.js'
import sectionRouter from './sections.js'
import lessonRouter from './lessons.js'
import materialRouter from './materials.js'
import taskRouter from './tasks.js'
import examRouter from './exams.js'




import express from 'express'

const router = express.Router()

router.use('/api', adminRoter)
router.use('/api', teacherRouter)
router.use('/api', categoryRouter)
router.use('/api', courseRouter)
router.use('/api', authRouter)
router.use('/api', sectionRouter)
router.use('/api', lessonRouter)
router.use('/api', materialRouter)
router.use('/api', taskRouter)
router.use('/api', examRouter)


 


export default router