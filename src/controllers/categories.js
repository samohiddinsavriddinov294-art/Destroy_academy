import categoriesService from "../services/category.js";

class CategoryController {
  async addCategories(req, res, next) {
    let resData = await categoriesService.addCategories(req, next);
    return res.status(resData.status).json(resData);
  }

  async getAllCategories(req, res) {
    let resData = await categoriesService.getAllCategories();

    return res.status(resData.status).json(resData);
  }

  async updateCategories(req, res) {
    let resData = await categoriesService.updateCategories(req);

    return res.status(resData.status).json(resData);
  }

  async deleteCategory(req, res) {
  let resData = await categoriesService.deleteCategory(req);
  return res.status(resData.status).json(resData);
}
}

const categoriesController = new CategoryController()
export default categoriesController
