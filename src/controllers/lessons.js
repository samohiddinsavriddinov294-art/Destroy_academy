import lessonService from "../services/lesson.js";

class LessonController {
  async addLesson(req, res, next) {
    let resData = await lessonService.addLesson(req, next);

    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }

  async getLessons(req, res, next) {
    let resData = await lessonService.getLessons(req, next);

    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }

  async updateLesson(req, res, next) {
    let resData = await lessonService.updateLesson(req, next);
    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }

  async deleteLesson(req, res, next) {
    let resData = await lessonService.deleteLesson(req, next);
    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }
}

const lessonController = new LessonController();
export default lessonController;
