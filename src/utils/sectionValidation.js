import Joi from 'joi'

export const addSectionSchema = Joi.object({
    name: Joi.string().min(2).max(100).required(),
    course_id: Joi.number().integer().positive().required()
    
})

export const updateSectionSchema = Joi.object({
    name: Joi.string().min(2).max(100).optional(),
    course_id: Joi.number().integer().positive().optional()
})