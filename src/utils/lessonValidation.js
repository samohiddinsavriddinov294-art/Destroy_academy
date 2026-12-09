import Joi from "joi";

export const addLessonSchema = Joi.object({
  section_id: Joi.number().integer().required(),
  name: Joi.string().min(2).max(100).required(),
  description: Joi.string().min(3).max(500).required(),
});

export const updateLessonSchema = Joi.object({
  name: Joi.string().min(2).max(100),
  description: Joi.string().min(3).max(500),
});