import express from "express";
import taskController from "../controllers/tasks.js";
import middleware from "../middlewares/taskValidations.js";
import authGuard from "../middlewares/auth.guard.js";
import roleGuard from "../middlewares/role.guard.js";

const router = express.Router();

router
  .get("/tasks/:lessonId",authGuard,roleGuard("teacher", "admin"),taskController.getTasks)
  .post("/tasks",authGuard,roleGuard("teacher"),middleware.addTaskValidate,taskController.addTask,)
  .patch("/tasks/:taskId",authGuard,roleGuard("teacher", "admin"),middleware.updateTaskValidate,taskController.updateTask,)
  .delete("/tasks/:taskId",authGuard,roleGuard("teacher", "admin"),taskController.deleteTask,);

export default router;