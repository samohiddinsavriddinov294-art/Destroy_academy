import { extname, join } from "path";
import { unlinkSync, existsSync } from "fs";
import pool from "../config/db.js";
import {
  ForbiddenError,
  InternalServerError,
  NotFoundError,
} from "../utils/error.js";

class MaterialsService {
  async addMaterial(req, next) {
    const { lesson_id, description } = req.body;
    const { file } = req.files;
    let teacherId = req.user.id;

    let existLesson = await pool.query(
      "select c.teacher_id from lessons l inner join sections s on l.section_id = s.id inner join courses c on s.course_id = c.id where l.id = $1",
      [lesson_id],
    );

    if (!existLesson.rows.length) {
      return next(new NotFoundError(404, "Lesson is not found"));
    }

    if (existLesson.rows[0].teacher_id != teacherId) {
      return next(new NotFoundError(403, "You do not have a access"));
    }

    const filename = Date.now() + extname(file.name);

    await pool.query(
      "insert into materials(lesson_id, description, file) values ($1, $2, $3)",
      [lesson_id, description, filename],
    );

    file.mv(
      join(process.cwd(), "src", "uploads", "materials", filename),
      (err) => {
        if (err) {
          console.log(err);
        }
      },
    );

    return {
      status: 201,
      message: "Material successfully added!",
    };
  }

  async getMaterials(req, next) {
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

    const materials = await pool.query(
      `select m.id, l.name as lesson_name, m.description, m.file 
       from materials m 
       inner join lessons l on m.lesson_id = l.id 
       where m.lesson_id = $1`,
      [lessonId],
    );

    return {
      status: 200,
      data: materials.rows,
    };
  }

  async updateMaterial(req, next) {
    try {
      const { materialId } = req.params;
      const { id, role } = req.user;

      let description;
      if (req.body) {
        description = req.body.description;
      }


      const existMaterial = await pool.query(
        `select m.description, m.file, c.teacher_id 
         from materials m 
         inner join lessons l on m.lesson_id = l.id 
         inner join sections s on l.section_id = s.id 
         inner join courses c on s.course_id = c.id 
         where m.id = $1`,
        [materialId],
      );

      if (!existMaterial.rows.length) {
        return next(new NotFoundError(404, "Material is not found!"));
      }

      const oldMaterial = existMaterial.rows[0];

      if (role === "teacher" && oldMaterial.teacher_id != id) {
        return next(new ForbiddenError(403, "You do not have access"));
      }

      let filename = oldMaterial.file;
      if (req.files && req.files.file) {
        const { file } = req.files;
        const oldPath = join(
          process.cwd(),
          "src",
          "uploads",
          "materials",
          oldMaterial.file,
        );
        if (existsSync(oldPath)) {
          unlinkSync(oldPath);
        }

        filename = Date.now() + extname(file.name);
        await file.mv(
          join(process.cwd(), "src", "uploads", "materials", filename),
        );
      }

      let updatedDescription = oldMaterial.description;
      if (description) {
        updatedDescription = description;
      }

      await pool.query(
        "update materials set description = $1, file = $2 where id = $3",
        [updatedDescription, filename, materialId],
      );

      return {
        status: 200,
        message: "Material is successfully updated!",
      };
    } catch (error) {
      next(new InternalServerError(500, error.message));
    }
  }

  async deleteMaterial(req, next) {
    try {
      const { materialId } = req.params;
      const { id, role } = req.user;

      const existMaterial = await pool.query(
        `select m.file, c.teacher_id 
         from materials m 
         inner join lessons l on m.lesson_id = l.id 
         inner join sections s on l.section_id = s.id 
         inner join courses c on s.course_id = c.id 
         where m.id = $1`,
        [materialId],
      );

      if (!existMaterial.rows.length) {
        return next(new NotFoundError(404, "Material is not found!"));
      }

      const material = existMaterial.rows[0];

      if (role === "teacher" && material.teacher_id != id) {
        return next(new ForbiddenError(403, "You do not have access"));
      }

      const filePath = join(
        process.cwd(),
        "src",
        "uploads",
        "materials",
        material.file,
      );
      if (existsSync(filePath)) {
        unlinkSync(filePath);
      }

      await pool.query("delete from materials where id = $1", [materialId]);

      return {
        status: 200,
        message: "Material is successfully deleted!",
      };
    } catch (error) {
      next(new InternalServerError(500, error.message));
    }
  }
}

const materialService = new MaterialsService();
export default materialService;
