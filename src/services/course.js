import pool from "../config/db.js";
import { extname, join } from "path";
import { InternalServerError, NotFoundError } from "../utils/error.js";

class CourseService {
  async addCourse(req, next) {
    try {
      const { banner, intro_video } = req.files;
      const { name, description, level, price, category_id } = req.body;
      let teacherId = req.user.id;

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
        "insert into courses( banner, intro_video, teacher_id, name, description, level, price, category_id) values($1, $2, $3, $4, $5, $6, $7, $8)",
        [
          banner_name,
          intro_name,
          teacherId,
          name,
          description,
          level,
          price,
          category_id,
        ],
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
      next(new InternalServerError(500, error));
    }
  }

  async getAllCourses() {
    try {
      let courses = await pool.query("select * from courses");
      return {
        status: 200,
        data: courses.rows,
      };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }

  async updateCourse(req, next) {
    try {
      const { courseId } = req.params;
      const { name, description, level, price } = req.body;

      const existCourse = await pool.query(
        "select * from courses WHERE id = $1",
        [courseId],
      );

      if (!existCourse.rows.length) {
        return next(new NotFoundError(404, "Course not found with this id!"));
      }

      const oldCourse = existCourse.rows[0];

      const updatedName = name || oldCourse.name;
      const updatedDescription = description || oldCourse.description;
      const updatedLevel = level || oldCourse.level;
      const updatedPrice = price || oldCourse.price;

      await pool.query(
        `update courses set name = $1, description = $2, level = $3, price = $4 where id = $5`,
        [
          updatedName,
          updatedDescription,
          updatedLevel,
          updatedPrice,
          courseId,
        ]
      );

      return {
        status: 200,
        message: "Course successfully updated!",
      };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }

  async deleteCourse(req, next) {
    try {
      const { courseId } = req.params;

      const delCourse = await pool.query(
        "select * from courses where id = $1",
        [courseId]
      );

      if (!delCourse.rows.length) {
        return next(new NotFoundError(404, "Course is not found with this id!"));
      }

      await pool.query("delete from courses where id = $1", [courseId]);

      return {
        status: 200,
        message: "Course is successfully deleted!",
      };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }
}

const courseService = new CourseService();
export default courseService;
