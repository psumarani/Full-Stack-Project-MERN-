import Joi from 'joi';

export const addToCartSchema = Joi.object({
    title: Joi.string().required(),
    price: Joi.number().required(),
    category: Joi.string().optional(),
    description: Joi.string().optional(),
    image: Joi.string().uri().optional(),
    qty: Joi.number().integer().min(1).optional()
});

export const deleteCartQuerySchema = Joi.object({
    title: Joi.string().required()
});
