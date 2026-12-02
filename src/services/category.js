import pool from "../config/db.js";
import { ConflictError, InternalServerError } from "../utils/error.js";

class CategoriesService {
  async addCategories(req, next) {
    try {
      const { name } = req.body;

      const existCategory = await pool.query(
        "select * from categories where name = $1",
        [name],
      );

      if (existCategory.rows.length) {
        return next(new ConflictError(409,"This category was already created!"))
      }

      await pool.query("insert into categories(name) values($1)", [name]);

      return {
        status: 201,
        message: "Category is successfully created!",
      };
    } catch (error) {
      next(new InternalServerError(500, error))
    }
  }

  async getAllCategories() {
    const categories = await pool.query("select * from categories");

    return {
      status: 200,
      data: categories.rows,
    };
  }

  async updateCategories(req) {
    const { categoryId } = req.params;
    const { name } = req.body;

    let upCategory = await pool.query(
      "select * from categories where id = $1",
      [categoryId],
    );

    if (upCategory.rows.length === 0) {
      return {
        status: 404,
        message: "Category is not found with this id!",
      };
    }

    let info = name ? `name='${name}'` : "";

    await pool.query(`update categories set ${info} where id=$1`, [categoryId]);

    return { status: 200, message: "Category updated" };
  }

  async deleteCategory(req) {
    const { categoryId } = req.params;

    let delCategory = await pool.query(
      "select * from categories where id = $1",
      [categoryId],
    );

    if (delCategory.rows.length === 0) {
      return {
        status: 404,
        message: "Category is not found with this id!",
      };
    }

    await pool.query("delete from categories where id = $1", [categoryId]);

    return {
      status: 200,
      message: "Category is successfully deleted",
    };
  }
}

const categoriesService = new CategoriesService();
export default categoriesService;
