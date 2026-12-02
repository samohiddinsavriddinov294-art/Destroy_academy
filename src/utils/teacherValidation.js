import Joi from "joi";

export const teacherAddSchema = Joi.object({
  fullname: Joi.string().trim().min(3).required(),
  phone: Joi.string()
    .pattern(/^998(9[012345789]|3[3]|7[1]|8[8]|5[0])[0-9]{7}$/)
    .required(),
  password: Joi.string().alphanum().min(6).max(20).required(),
  experience: Joi.number().positive(),
  job: Joi.string(),
  site: Joi.string().uri(),
  description: Joi.string(),
  facebook: Joi.string().uri(),
  telegram: Joi.string().uri(),
  instagram: Joi.string().uri(),
  linkedin: Joi.string().uri(),
  github: Joi.string().uri(),
});

export const updateTeacherSchema = Joi.object({
  fullname: Joi.string().trim(),
  phone: Joi.string().pattern(
    /^998(9[012345789]|3[3]|7[1]|8[8]|5[0])[0-9]{7}$/,
  ),
});
