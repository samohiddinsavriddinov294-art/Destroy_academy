import express from "express";
import categoryController from "../controllers/categories.js";
import middleware from '../middlewares/categoryValidations.js'
import authGuard from "../middlewares/auth.guard.js";
import roleGuard from "../middlewares/role.guard.js";

const router = express.Router();

router
    .get('/categories/all', categoryController.getAllCategories)
    .post('/categories',authGuard,roleGuard('admin'),middleware.createCategoryMiddle, categoryController.addCategories)
    .put('/categories/:categoryId',authGuard,roleGuard('admin'),middleware.updateCategoryMiddle, categoryController.updateCategories)
    .delete('/categories/:categoryId', categoryController.deleteCategory)

export default router 