import adminRoter from './admins.js';
import teacherRouter from './teachers.js';
import categoryRouter from './categories.js';
import courseRouter from './courses.js';
import express from 'express'

const router = express.Router()

router.use('/api', adminRoter)
router.use('/api', teacherRouter)
router.use('/api', categoryRouter)
router.use('/api', courseRouter)


export default router