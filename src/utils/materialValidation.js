import Joi from "joi";

export const addMaterialSchema = Joi.object({
  lesson_id: Joi.number().integer().required(),
  description: Joi.string().min(3).max(500).required(),
});

export const updateMaterialSchema = Joi.object({
  description: Joi.string().min(3).max(500),
});