import {
  addLessonSchema,
  updateLessonSchema,
} from "../utils/lessonValidation.js";
import { BadRequestError } from "../utils/error.js";

class LessonMiddleware {
  addLessonMiddle(req, res, next) {
    const { error } = addLessonSchema.validate(req.body);
    if (error) {
      return next(new BadRequestError(400, error.message));
    }

    if (!req.files) {
      return next(new BadRequestError(400, "Video file is required!"));
    }

    if (!req.files.file) {
      return next(new BadRequestError(400, "Video file is required!"));
    }

    next();
  }

  updateLessonMiddle(req, res, next) {
    let bodyData = {};
    if (req.body) {
      bodyData = req.body;
    }

    const { error } = updateLessonSchema.validate(bodyData);
    if (error) {
      return next(new BadRequestError(400, error.message));
    }

    next();
  }
}

const lessonMiddleware = new LessonMiddleware();
export default lessonMiddleware;
