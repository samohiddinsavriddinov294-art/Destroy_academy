import { extname, join } from "path";
import { unlinkSync, existsSync } from "fs";
import pool from "../config/db.js";
import {
  ForbiddenError,
  InternalServerError,
  NotFoundError,
} from "../utils/error.js";

class LessonService {
  async addLesson(req, next) {
    const { section_id, name, description } = req.body;
    const { file } = req.files;
    let teacherId = req.user.id;

    let existSection = await pool.query(
      "select * from sections where id = $1",
      [section_id],
    );
    if (!existSection.rows.length) {
      return next(new NotFoundError(404, "Section is not found!"));
    }

    let permission = await pool.query(
      "select * from sections s inner join courses c on s.course_id = c.id where s.id = $1",
      [section_id],
    );

    if (permission.rows[0].teacher_id != teacherId) {
      return next(new ForbiddenError(403, "You do not have a access"));
    }

    const filename = Date.now() + extname(file.name);

    await pool.query(
      "insert into lessons(section_id, name, description, file) values ($1, $2, $3, $4)",
      [section_id, name, description, filename],
    );

    file.mv(
      join(process.cwd(), "src", "uploads", "videos", filename),
      (err) => {
        if (err) {
          console.log(err);
        }
      },
    );

    return {
      status: 201,
      message: "Lesson is successfully added!",
    };
  }

  async getLessons(req, next) {
    try {
      const { sectionId } = req.params;
      const { id, role } = req.user;

      const existSection = await pool.query(
        `select s.*, c.teacher_id 
         from sections s 
         inner join courses c on s.course_id = c.id 
         where s.id = $1`,
        [sectionId],
      );

      if (!existSection.rows.length) {
        return next(new NotFoundError(404, "Section Not Found"));
      }

      if (role === "teacher" && existSection.rows[0].teacher_id != id) {
        return next(new ForbiddenError(403, "You do not have access"));
      }

      const lessons = await pool.query(
        "select * from lessons where section_id = $1",
        [sectionId],
      );

      return { status: 200, data: lessons.rows };
    } catch (error) {
      next(new InternalServerError(500, error.message));
    }
  }

  async updateLesson(req, next) {
    try {
      const { lessonId } = req.params;
      const { id, role } = req.user;

      let name;
      let description;
      if (req.body) {
        name = req.body.name;
        description = req.body.description;
      }

      const existLesson = await pool.query(
        `select l.*, c.teacher_id 
         from lessons l 
         inner join sections s on l.section_id = s.id 
         inner join courses c on s.course_id = c.id 
         where l.id = $1`,
        [lessonId],
      );

      if (!existLesson.rows.length) {
        return next(new NotFoundError(404, "Lesson is not found!"));
      }

      const oldLesson = existLesson.rows[0];

      if (role === "teacher" && oldLesson.teacher_id != id) {
        return next(new ForbiddenError(403, "You do not have access"));
      }

      let filename = oldLesson.file;
      if (req.files && req.files.file) {
        const { file } = req.files;
        const oldPath = join(
          process.cwd(),
          "src",
          "uploads",
          "videos",
          oldLesson.file,
        );
        if (existsSync(oldPath)) {
          unlinkSync(oldPath);
        }

        filename = Date.now() + extname(file.name);
        await file.mv(
          join(process.cwd(), "src", "uploads", "videos", filename),
        );
      }

      let updatedName = oldLesson.name;
      if (name) {
        updatedName = name;
      }

      let updatedDescription = oldLesson.description;
      if (description) {
        updatedDescription = description;
      }

      await pool.query(
        "update lessons set name = $1, description = $2, file = $3 where id = $4",
        [updatedName, updatedDescription, filename, lessonId],
      );

      return {
        status: 200,
        message: "Lesson is successfully updated!",
      };
    } catch (error) {
      next(new InternalServerError(500, error.message));
    }
  }

  async deleteLesson(req, next) {
    try {
      const { lessonId } = req.params;
      const { id, role } = req.user;

      const existLesson = await pool.query(
        `select l.*, c.teacher_id 
         from lessons l 
         inner join sections s on l.section_id = s.id 
         inner join courses c on s.course_id = c.id 
         where l.id = $1`,
        [lessonId],
      );

      if (!existLesson.rows.length) {
        return next(new NotFoundError(404, "Lesson is not found!"));
      }

      const lesson = existLesson.rows[0];

      if (role === "teacher" && lesson.teacher_id != id) {
        return next(new ForbiddenError(403, "You do not have access"));
      }

      const filePath = join(
        process.cwd(),
        "src",
        "uploads",
        "videos",
        lesson.file,
      );
      if (existsSync(filePath)) {
        unlinkSync(filePath);
      }

      await pool.query("delete from lessons where id = $1", [lessonId]);

      return {
        status: 200,
        message: "Lesson is successfully deleted!",
      };
    } catch (error) {
      next(new InternalServerError(500, error.message));
    }
  }
}

const lessonService = new LessonService();
export default lessonService;
