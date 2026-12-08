import express from "express";
import sectionController from "../controllers/sections.js";
import middleware from "../middlewares/sectionValidation.js";

import authGuard from "../middlewares/auth.guard.js";
import roleGuard from "../middlewares/role.guard.js";

const router = express.Router();

router
    .get('/sections/:courseId',authGuard,roleGuard('teacher', 'admin'), sectionController.getSectionByCourseId)
    .post("/sections",authGuard,roleGuard('admin', 'teacher'),middleware.addSectionMiddle,sectionController.addSection,)
    .patch('/sections/:sectionId', authGuard, roleGuard('admin', 'teacher'), middleware.updateSectionMiddle, sectionController.updateSection)
    .delete('/sections/:sectionId', authGuard, roleGuard('teacher', 'admin'), sectionController.deleteSection)

export default router; 
