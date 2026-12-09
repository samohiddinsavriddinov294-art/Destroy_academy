import {
  addMaterialSchema,
  updateMaterialSchema,
} from "../utils/materialValidation.js";
import { BadRequestError } from "../utils/error.js";

class MaterialMiddleware {
  addMaterialMiddle(req, res, next) {
    if (!req.body) {
      return next(new BadRequestError(400, "Body data is required!"));
    }

    const { error } = addMaterialSchema.validate(req.body);
    if (error) {
      return next(new BadRequestError(400, error.message));
    }

    if (!req.files) {
      return next(new BadRequestError(400, "Material file is required!"));
    }

    if (!req.files.file) {
      return next(new BadRequestError(400, "Material file is required!"));
    }

    next();
  }

  updateMaterialMiddle(req, res, next) {
    if (req.body) {
      const { error } = updateMaterialSchema.validate(req.body);
      if (error) {
        return next(new BadRequestError(400, error.message));
      }
    }

    next();
  }
}

const materialMiddleware = new MaterialMiddleware();
export default materialMiddleware;