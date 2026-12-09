import examService from "../services/exam.js";

class ExamController {
  async getExam(req, res, next) {
    let resData = await examService.getExam(req, next);
    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }

  async addExam(req, res, next) {
    let resData = await examService.addExam(req, next);
    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }

  async updateExam(req, res, next) {
    let resData = await examService.updateExam(req, next);
    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }

  async deleteExam(req, res, next) {
    let resData = await examService.deleteExam(req, next);
    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }
}

const examController = new ExamController();
export default examController;