import examValidation from "../utils/examValidation.js";
import { BadRequestError } from "../utils/error.js";

class ExamMiddleware {
  addExamValidate(req, res, next) {
    if (!req.body) {
      return next(new BadRequestError(400, "Body data is required!"));
    }

    const { error } = examValidation.addExamSchema.validate(req.body);
    if (error) {
      return next(new BadRequestError(400, error.message));
    }

    next();
  }

  updateExamValidate(req, res, next) {
    if (req.body) {
      const { error } = examValidation.updateExamSchema.validate(req.body);
      if (error) {
        return next(new BadRequestError(400, error.message));
      }
    }

    next();
  }
}

const examMiddleware = new ExamMiddleware();
export default examMiddleware;
