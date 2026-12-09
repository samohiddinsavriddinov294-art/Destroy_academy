import Joi from "joi";

class TaskValidation {
  addTaskSchema = Joi.object({
    lesson_id: Joi.number().integer().positive().required(),
    description: Joi.string().min(2).max(500).required(),
  });

  updateTaskSchema = Joi.object({
    description: Joi.string().min(2).max(500).optional(),
  });
}

const taskValidation = new TaskValidation();
export default taskValidation;