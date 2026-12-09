import taskService from "../services/task.js";

class TaskController {
  async addTask(req, res, next) {
    try {
      const data = await taskService.addTask(req, next);
      if (data) {
        return res.status(data.status).json(data);
      }
    } catch (error) {
      next(error);
    }
  }

  async getTasks(req, res, next) {
    try {
      const data = await taskService.getTasks(req, next);
      if (data) {
        return res.status(data.status).json(data);
      }
    } catch (error) {
      next(error);
    }
  }

  async updateTask(req, res, next) {
    try {
      const data = await taskService.updateTask(req, next);
      if (data) {
        return res.status(data.status).json(data);
      }
    } catch (error) {
      next(error);
    }
  }

  async deleteTask(req, res, next) {
    try {
      const data = await taskService.deleteTask(req, next);
      if (data) {
        return res.status(data.status).json(data);
      }
    } catch (error) {
      next(error);
    }
  }
}

const taskController = new TaskController();
export default taskController;
