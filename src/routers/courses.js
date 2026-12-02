import express from "express";
import courseController from "../controllers/courses.js";
// import middleware from '../middlewares/categoryValidations.js'

const router = express.Router();

router
    // .get('/api/courses/all', courseController.getAllCourses)
    .post('/courses',courseController.addCourse)
    // .put('/api/categories/:categoryId',middleware.updateCategoryMiddle, courseController.updateCategories)
    // .delete('/api/categories/:categoryId', courseController.deleteCategory)

export default router
