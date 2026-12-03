import { extname } from "path";
import { createCourseSchema, updateCourseSchema } from "../utils/courseValidation.js";
import { BadRequestError, UnsupportedMediaTypeError } from "../utils/error.js";

export default {
  createCourseMiddle: (req, res, next) => {
    const { error } = createCourseSchema.validate(req.body);
    if (error) {
      return next(new BadRequestError(400, error.message));
    }

    if (!req.files || !req.files.banner || !req.files.intro_video) {
      return next(
        new BadRequestError(400, "Banner va intro_video yuklanishi shart!"),
      );
    }

    const { banner, intro_video } = req.files;

    const allowedImages = [".jpg", ".jpeg", ".png", ".svg"];
    const allowedVideos = [".mp4", ".mov", ".avi", ".webm"];

    const bannerExtname = extname(banner.name);
    const videoExtname = extname(intro_video.name);

    if (!allowedImages.includes(bannerExtname)) {
      return next(
        new UnsupportedMediaTypeError(
          415,
          "Banner faqat rasm formatida bo'lishi kerak (.jpg, .png, .webp, .avi)!",
        ),
      );
    }

    if (!allowedVideos.includes(videoExtname)) {
      return next(
        new UnsupportedMediaTypeError(
          415,
          "Intro video faqat video formatida bo'lishi kerak (.mp4, .mov, .mkv)!",
        ),
      );
    }

    return next();
  },

  updateCourseMiddle: (req, res, next) => {
    const { error } = updateCourseSchema.validate(req.body);
    if (error) {
      return next(new BadRequestError(400, error.message));
    }

    return next();
  },

  
};
