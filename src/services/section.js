import pool from "../config/db.js";
import {
  ConflictError,
  ForbiddenError,
  NotFoundError,
} from "../utils/error.js";

class SectionService {
  async getSectionByCourseId(req, next) {
    const { courseId } = req.params;
    const { id, role } = req.user;

    const existCourse = await pool.query(
      "select * from courses where id = $1",
      [courseId],
    );

    if (!existCourse.rows.length) {
      return next(new NotFoundError(404, "Course not found"));
    }

    if (role === "teacher" && existCourse.rows[0].teacher_id != id) {
      return next(new ForbiddenError(403, "You do not have a access"));
    }

    let sections = await pool.query(
      "select * from sections where course_id = $1",
      [courseId],
    );

    return {
      status: 200,
      data: sections.rows,
    };
  }

  async addSection(req, next) {
    const { course_id, name } = req.body;

    let teacherId = req.user.id;

    const existCourse = await pool.query(
      "select * from courses where id = $1",
      [course_id],
    );

    if (!existCourse.rows.length) {
      return next(new NotFoundError(404, "Course not found!"));
    }

    if (existCourse.rows[0].teacher_id != teacherId) {
      return next(new ForbiddenError(403, "You can not add a section"));
    }

    let existSection = await pool.query(
      "select * from sections where course_id = $1 and name = $2",
      [course_id, name],
    );
    if (existSection.rows.length) {
      return next(
        new ConflictError(409, "Section was created with these info"),
      );
    }

    await pool.query("insert into sections(course_id, name) values($1, $2)", [
      course_id,
      name,
    ]);

    return {
      status: 201,
      message: "Section successfully added!",
    };
  }

  async updateSection(req, next) {
    const { sectionId } = req.params;
    const { name } = req.body;
    const { id, role } = req.user;

    const existSection = await pool.query(
      "select * from sections where id = $1",
      [sectionId],
    );

    if (!existSection.rows.length) {
      return next(new NotFoundError(404, "Section not found!"));
    }

    const courseId = existSection.rows[0].course_id;
    const existCourse = await pool.query(
      "select * from courses where id = $1",
      [courseId],
    );

    if (role === "teacher" && existCourse.rows[0].teacher_id != id) {
      return next(new ForbiddenError(403, "You can not update this section"));
    }

    const sameSection = await pool.query(
      "select * from sections where course_id = $1 and name = $2 and id != $3",
      [courseId, name, sectionId],
    );

    if (sameSection.rows.length) {
      return next(
        new ConflictError(
          409,
          "Section with this name already exists in this course",
        ),
      );
    }

    await pool.query("update sections set name = $1 where id = $2", [
      name,
      sectionId,
    ]);

    return {
      status: 200,
      message: "Section successfully updated!",
    };
  }

  async deleteSection(req, next) {
    const { sectionId } = req.params;
    const { id, role } = req.user;

    const delSection = await pool.query(
      "select * from sections where id = $1",
      [sectionId],
    );

    if (!delSection.rows.length) {
      return next(new NotFoundError(404, "Section is not found"));
    }

    const courseId = delSection.rows[0].course_id;
    const existCourse = await pool.query(
      "select * from courses where id = $1",
      [courseId],
    );

    if (role === "teacher" && existCourse.rows[0].teacher_id != id) {
      return next(new ForbiddenError(403, "You can not delete this section"));
    }

    await pool.query("delete from sections where id = $1", [sectionId]);

    return {
      status: 200,
      message: "Section is successfully deleted!",
    };
  }
}

const sectionService = new SectionService();
export default sectionService;
