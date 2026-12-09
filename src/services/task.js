import { extname, join } from "path";
import { unlinkSync, existsSync } from "fs";
import pool from "../config/db.js";
import {
  ForbiddenError,
  InternalServerError,
  NotFoundError,
} from "../utils/error.js";

class TasksService {
  async addTask(req, next) {
    try {
      const { lesson_id, description } = req.body;
      const { file } = req.files;
      const { id, role } = req.user;

      const existLesson = await pool.query(
        `select c.teacher_id 
         from lessons l 
         inner join sections s on l.section_id = s.id 
         inner join courses c on s.course_id = c.id 
         where l.id = $1`,
        [lesson_id],
      );

      if (!existLesson.rows.length) {
        return next(new NotFoundError(404, "Lesson is not found"));
      }

      if (role === "teacher" && existLesson.rows[0].teacher_id != id) {
        return next(new ForbiddenError(403, "You do not have access"));
      }

      const filename = Date.now() + extname(file.name);

      await pool.query(
        "insert into tasks(lesson_id, description, file) values ($1, $2, $3)",
        [lesson_id, description, filename],
      );

      await file.mv(
        join(process.cwd(), "src", "uploads", "tasks", filename),
      );

      return {
        status: 201,
        message: "Task successfully added!",
      };
    } catch (error) {
      next(new InternalServerError(500, error.message));
    }
  }

  async getTasks(req, next) {
    try {
      const { lessonId } = req.params;
      const { id, role } = req.user;

      const existLesson = await pool.query(
        `select l.id, c.teacher_id 
         from lessons l 
         inner join sections s on l.section_id = s.id 
         inner join courses c on s.course_id = c.id 
         where l.id = $1`,
        [lessonId],
      );

      if (!existLesson.rows.length) {
        return next(new NotFoundError(404, "Lesson is not found"));
      }

      if (role === "teacher" && existLesson.rows[0].teacher_id != id) {
        return next(new ForbiddenError(403, "You do not have access"));
      }

      const tasks = await pool.query(
        `select t.id, l.name as lesson_name, t.description, t.file 
         from tasks t 
         inner join lessons l on t.lesson_id = l.id 
         where t.lesson_id = $1`,
        [lessonId],
      );

      return {
        status: 200,
        data: tasks.rows,
      };
    } catch (error) {
      next(new InternalServerError(500, error.message));
    }
  }

  async updateTask(req, next) {
    try {
      const { taskId } = req.params;
      const { id, role } = req.user;

      let description;
      if (req.body) {
        description = req.body.description;
      }

      const existTask = await pool.query(
        `select t.description, t.file, c.teacher_id 
         from tasks t 
         inner join lessons l on t.lesson_id = l.id 
         inner join sections s on l.section_id = s.id 
         inner join courses c on s.course_id = c.id 
         where t.id = $1`,
        [taskId],
      );

      if (!existTask.rows.length) {
        return next(new NotFoundError(404, "Task is not found!"));
      }

      const oldTask = existTask.rows[0];

      if (role === "teacher" && oldTask.teacher_id != id) {
        return next(new ForbiddenError(403, "You do not have access"));
      }

      let filename = oldTask.file;
      if (req.files && req.files.file) {
        const { file } = req.files;
        const oldPath = join(
          process.cwd(),
          "src",
          "uploads",
          "tasks",
          oldTask.file,
        );
        if (existsSync(oldPath)) {
          unlinkSync(oldPath);
        }

        filename = Date.now() + extname(file.name);
        await file.mv(
          join(process.cwd(), "src", "uploads", "tasks", filename),
        );
      }

      let updatedDescription = oldTask.description;
      if (description) {
        updatedDescription = description;
      }

      await pool.query(
        "update tasks set description = $1, file = $2 where id = $3",
        [updatedDescription, filename, taskId],
      );

      return {
        status: 200,
        message: "Task is successfully updated!",
      };
    } catch (error) {
      next(new InternalServerError(500, error.message));
    }
  }

  async deleteTask(req, next) {
    try {
      const { taskId } = req.params;
      const { id, role } = req.user;

      const existTask = await pool.query(
        `select t.file, c.teacher_id 
         from tasks t 
         inner join lessons l on t.lesson_id = l.id 
         inner join sections s on l.section_id = s.id 
         inner join courses c on s.course_id = c.id 
         where t.id = $1`,
        [taskId],
      );

      if (!existTask.rows.length) {
        return next(new NotFoundError(404, "Task is not found!"));
      }

      const task = existTask.rows[0];

      if (role === "teacher" && task.teacher_id != id) {
        return next(new ForbiddenError(403, "You do not have access"));
      }

      const filePath = join(
        process.cwd(),
        "src",
        "uploads",
        "tasks",
        task.file,
      );
      if (existsSync(filePath)) {
        unlinkSync(filePath);
      }

      await pool.query("delete from tasks where id = $1", [taskId]);

      return {
        status: 200,
        message: "Task is successfully deleted!",
      };
    } catch (error) {
      next(new InternalServerError(500, error.message));
    }
  }
}

const taskService = new TasksService();
export default taskService;