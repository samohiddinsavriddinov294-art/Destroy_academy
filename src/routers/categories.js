import express from "express";
import categoryController from "../controllers/categories.js";
import middleware from '../middlewares/categoryValidations.js'

const router = express.Router();

router
    .get('/categories/all', categoryController.getAllCategories)
    .post('/categories',middleware.createCategoryMiddle, categoryController.addCategories)
    .put('/categories/:categoryId',middleware.updateCategoryMiddle, categoryController.updateCategories)
    .delete('/categories/:categoryId', categoryController.deleteCategory)

export default router 