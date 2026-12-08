import sectionService from "../services/section.js";

class SectionController {
  async getSectionByCourseId(req, res, next) {
    let resData = await sectionService.getSectionByCourseId(req, next);

    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }
 
  async addSection(req, res, next) {
    let resData = await sectionService.addSection(req, next);

    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }

  async updateSection(req, res, next) {
    let resData = await sectionService.updateSection(req, next);

    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }

  async deleteSection(req, res, next) {
    let resData = await sectionService.deleteSection(req, next);

    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }
}

const sectionController = new SectionController();
export default sectionController;
