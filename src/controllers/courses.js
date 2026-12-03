import courseService from "../services/course.js";

class CourseController {
  async addCourse(req, res, next) {
    let resData = await courseService.addCourse(req, next)
    if(resData){
        return res.status(resData.status).json(resData)
    }
  }

  async getAllCourses(req, res, next) {
    let resData = await courseService.getAllCourses(req, next)
    if(resData){
        return res.status(resData.status).json(resData)
    }
  }

  async updateCourse(req, res, next) {
    let resData = await courseService.updateCourse(req, next);
    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }

   async deleteCourse(req, res, next) {
    let resData = await courseService.deleteCourse(req, next);
    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }
}

const courseController = new CourseController()
export default courseController
