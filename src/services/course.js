import pool from "../config/db.js";
import { extname, join } from "path";
import { InternalServerError, NotFoundError } from "../utils/error.js";

class CourseService {
  async addCourse(req, next) {
    try {
      const { banner, intro_video } = req.files;
      const { name, description, level, price, category_id } = req.body;

      let banner_name = Date.now() + extname(banner.name);
      let intro_name = Date.now() + extname(intro_video.name);

      const existCategory = await pool.query(
        "select * from categories where id = $1",
        [category_id],
      );
      if (!existCategory.rows.length) {
        return next(new NotFoundError(404, "Category not found with this id!"));
      }
      await pool.query(
        "insert into courses( banner, intro_video, name, description, level, price, category_id) values($1, $2, $3, $4, $5, $6, $7)",
        [banner_name, intro_name, name, description, level, price, category_id],
      );

      banner.mv(
        join(process.cwd(), "src", "uploads", "images", banner_name),
        (err) => {
          if (err) {
            console.log(err);
          }
        },
      );

      intro_video.mv(
        join(process.cwd(), "src", "uploads", "videos", intro_name),
        (err) => {
          if (err) {
            console.log(err);
          }
        },
      );

      return {
        status: 201,
        message: "Course added!",
      };
    } catch (error) {
        next(new InternalServerError(500, error))
    }
  }
}

const courseService = new CourseService();
export default courseService;
