import express from "express";
import examController from "../controllers/exams.js";
import middleware from "../middlewares/examValidations.js";
import authGuard from "../middlewares/auth.guard.js";
import roleGuard from "../middlewares/role.guard.js";

const router = express.Router();

router
  .get("/exams/:lessonId",authGuard,roleGuard("teacher", "admin"),examController.getExam)
  .post("/exams",authGuard,roleGuard("teacher"),middleware.addExamValidate,examController.addExam)
  .patch("/exams/:examId",authGuard,roleGuard("teacher", "admin"),middleware.updateExamValidate,examController.updateExam,)
  .delete("/exams/:examId",authGuard,roleGuard("teacher", "admin"),examController.deleteExam,);

export default router;