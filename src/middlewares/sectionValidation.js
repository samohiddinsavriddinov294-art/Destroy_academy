import {
  addSectionSchema,
  updateSectionSchema,
} from "../utils/sectionValidation.js";
import { BadRequestError } from "../utils/error.js";

export default {
  addSectionMiddle: (req, res, next) => {
    const { error } = addSectionSchema.validate(req.body);
    if (error) {
      return next(new BadRequestError(400, error.details[0].message));
    }

    return next();
  },

  updateSectionMiddle: (req, res, next) => {
    const { error } = updateSectionSchema.validate(req.body);
    if (error) {
      return next(new BadRequestError(400, error.details[0].message));
    }

    return next();
  },
};