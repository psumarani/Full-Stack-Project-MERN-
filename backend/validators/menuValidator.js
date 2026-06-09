import Joi from 'joi';

export const addMenuSchema = Joi.object({
    itemName: Joi.string().required(),
    price: Joi.number().optional(),
    stock: Joi.number().integer().min(0).optional()
});

export const updateMenuSchema = Joi.object({
    itemName: Joi.string().required(),
    price: Joi.number().optional(),
    stock: Joi.number().integer().min(0).optional()
});

export const deleteMenuSchema = Joi.object({
    itemName: Joi.string().required()
});
