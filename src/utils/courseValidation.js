import Joi from "joi";

export const createCourseSchema = Joi.object({
  name: Joi.string().trim().min(2).max(150).required(),
  description: Joi.string().trim().min(5).required(),
  level: Joi.string().trim().required(),
  price: Joi.number().min(0).required(),
  category_id: Joi.number().integer().positive().required(),
});


export const updateCourseSchema = Joi.object({
  name: Joi.string().trim().min(2).max(150),
  description: Joi.string().trim().min(5),
  level: Joi.string().trim(),
  price: Joi.number().min(0),
});