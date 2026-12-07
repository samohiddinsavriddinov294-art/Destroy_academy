import pool from "../config/db.js";
import { ConflictError, ForbiddenError, NotFoundError } from "../utils/error.js";

class SectionService {
  async addSection(req, next) {
    const { course_id, name } = req.body;

    let teacherId = req.user.id

    const existCourse = await pool.query(
      "select * from courses where id = $1",
      [course_id],
    );

    if(existCourse.rows[0].teacher_id != teacherId){
        return next(new ForbiddenError(403, 'You can not add a section'))

    }

    if (!existCourse.rows.length) {
      return next(new NotFoundError(404, "Course not found!"));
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
}

const sectionService = new SectionService();
export default sectionService;
