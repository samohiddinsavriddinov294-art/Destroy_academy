import lessonService from "../services/lesson.js";

class LessonController {
  async addLesson(req, res, next) {
    let resData = await lessonService.addLesson(req, next);

    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }
}

const lessonController = new LessonController()
export default lessonController
