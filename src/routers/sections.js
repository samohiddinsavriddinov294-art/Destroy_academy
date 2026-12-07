import express from "express";
import sectionController from "../controllers/sections.js";
import middleware from "../middlewares/sectionValidation.js";

import authGuard from "../middlewares/auth.guard.js";
import roleGuard from "../middlewares/role.guard.js";

const router = express.Router();

router.post("/sections",authGuard,roleGuard('admin', 'teacher'),middleware.addSectionMiddle,sectionController.addSection,);

export default router; 
