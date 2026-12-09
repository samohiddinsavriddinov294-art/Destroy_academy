
import pool from "../config/db.js";
import {
  ForbiddenError,
  InternalServerError,
  NotFoundError,
} from "../utils/error.js";

class ExamService {
  async getExam(req, next) {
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
        return next(new NotFoundError(404, "Lesson is not found!"));
      }

      if (role === "teacher" && existLesson.rows[0].teacher_id != id) {
        return next(new ForbiddenError(403, "You do not have access!"));
      }

      const exams = await pool.query(
        `select e.id, l.name as lesson_name, e.question,
                e."variantA", e."variantB", e."variantC",
                e."variantD", e.answer
         from exams e
         inner join lessons l on e.lesson_id = l.id
         where e.lesson_id = $1`,
        [lessonId],
      );

      return {
        status: 200,
        data: exams.rows,
      };
    } catch (error) {
      next(new InternalServerError(500, error.message));
    }
  }

  async addExam(req, next) {
    try {
      const {
        lesson_id,
        question,
        variantA,
        variantB,
        variantC,
        variantD,
        answer,
      } = req.body;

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
        return next(new NotFoundError(404, "Lesson is not found!"));
      }

      if (role === "teacher" && existLesson.rows[0].teacher_id != id) {
        return next(new ForbiddenError(403, "You do not have access!"));
      }

      await pool.query(
        `insert into exams(
          lesson_id, question, "variantA", "variantB",
          "variantC", "variantD", answer
        )
        values($1, $2, $3, $4, $5, $6, $7)`,
        [
          lesson_id,
          question,
          variantA,
          variantB,
          variantC,
          variantD,
          answer.toUpperCase(),
        ],
      );

      return {
        status: 201,
        message: "Exam is successfully added!",
      };
    } catch (error) {
      next(new InternalServerError(500, error.message));
    }
  }

  async updateExam(req, next) {
    try {
      const { examId } = req.params;
      const { id, role } = req.user;

      const {
        question,
        variantA,
        variantB,
        variantC,
        variantD,
        answer,
      } = req.body;

      const existExam = await pool.query(
        `select e.question, e."variantA", e."variantB",
                e."variantC", e."variantD", e.answer, c.teacher_id
         from exams e
         inner join lessons l on e.lesson_id = l.id
         inner join sections s on l.section_id = s.id
         inner join courses c on s.course_id = c.id
         where e.id = $1`,
        [examId],
      );

      if (!existExam.rows.length) {
        return next(new NotFoundError(404, "Exam is not found!"));
      }

      const oldExam = existExam.rows[0];

      if (role === "teacher" && oldExam.teacher_id != id) {
        return next(new ForbiddenError(403, "You do not have access!"));
      }

      await pool.query(
        `update exams
         set question = $1,
             "variantA" = $2,
             "variantB" = $3,
             "variantC" = $4,
             "variantD" = $5,
             answer = $6
         where id = $7`,
        [
          question ?? oldExam.question,
          variantA ?? oldExam.variantA,
          variantB ?? oldExam.variantB,
          variantC ?? oldExam.variantC,
          variantD ?? oldExam.variantD,
          answer ? answer.toUpperCase() : oldExam.answer,
          examId,
        ],
      );

      return {
        status: 200,
        message: "Exam is successfully updated!",
      };
    } catch (error) {
      next(new InternalServerError(500, error.message));
    }
  }

  async deleteExam(req, next) {
    try {
      const { examId } = req.params;
      const { id, role } = req.user;

      const existExam = await pool.query(
        `select e.id, c.teacher_id
         from exams e
         inner join lessons l on e.lesson_id = l.id
         inner join sections s on l.section_id = s.id
         inner join courses c on s.course_id = c.id
         where e.id = $1`,
        [examId],
      );

      if (!existExam.rows.length) {
        return next(new NotFoundError(404, "Exam is not found!"));
      }

      if (role === "teacher" && existExam.rows[0].teacher_id != id) {
        return next(new ForbiddenError(403, "You do not have access!"));
      }

      await pool.query(
        "delete from exams where id = $1",
        [examId],
      );

      return {
        status: 200,
        message: "Exam is successfully deleted!",
      };
    } catch (error) {
      next(new InternalServerError(500, error.message));
    }
  }
}

const examService = new ExamService();
export default examService;
