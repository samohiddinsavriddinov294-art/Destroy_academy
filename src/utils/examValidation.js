
import Joi from "joi";

class ExamValidation {
  addExamSchema = Joi.object({
    lesson_id: Joi.number().integer().positive().required(),
    question: Joi.string().min(3).max(1000).required(),
    variantA: Joi.string().min(1).max(500).required(),
    variantB: Joi.string().min(1).max(500).required(),
    variantC: Joi.string().min(1).max(500).required(),
    variantD: Joi.string().min(1).max(500).required(),
    answer: Joi.string().valid("A", "B", "C", "D", "a", "b", "c", "d").required(),
  });

  updateExamSchema = Joi.object({
    question: Joi.string().min(3).max(1000).optional(),
    variantA: Joi.string().min(1).max(500).optional(),
    variantB: Joi.string().min(1).max(500).optional(),
    variantC: Joi.string().min(1).max(500).optional(),
    variantD: Joi.string().min(1).max(500).optional(),
    answer: Joi.string().valid("A", "B", "C", "D", "a", "b", "c", "d").optional(),
  });
}

const examValidation = new ExamValidation();
export default examValidation;
