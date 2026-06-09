import Joi from 'joi';

export const placeOrderSchema = Joi.object({
    orderName: Joi.string().required(),
    qty: Joi.number().integer().min(1).required(),
    price: Joi.number().required(),
    location: Joi.string().optional(),
    contactNo: Joi.string().optional()
});

export const updateOrderSchema = Joi.object({
    orderName: Joi.string().required(),
    qty: Joi.number().integer().min(1).optional(),
    price: Joi.number().optional(),
    location: Joi.string().optional(),
    contactNo: Joi.string().optional()
});

export const deleteOrderQuerySchema = Joi.object({
    orderName: Joi.string().required()
});
