import taskValidation from "../utils/taskValidation.js";
import { BadRequestError } from "../utils/error.js";

class TaskMiddleware {
  addTaskValidate = (req, res, next) => {
    try {
      const { error } = taskValidation.addTaskSchema.validate(req.body);
      if (error) {
        return next(new BadRequestError(400, error.message));
      }

      if (!req.files) {
        return next(new BadRequestError(400, "Task file is required"));
      }
      next();
    } catch (error) {
      next(error);
    }
  };

  updateTaskValidate = (req, res, next) => {
    try {
      if (req.body) {
        const { error } = taskValidation.updateTaskSchema.validate(req.body);
        if (error) {
          return next(new BadRequestError(400, error.message));
        }
      }

      next();
    } catch (error) {
      next(error);
    }
  };
}

const taskMiddleware = new TaskMiddleware();
export default taskMiddleware;
