import joi from"joi";

export const addBooksSchema = joi.object({
    title : joi.string().min(3).max(50).required(),
    author : joi.string().min(3).max(50).required(),
    publishedYear : joi.number().min(1500).max(new Date().getFullYear()).required(),
    availableCopies: joi.number().required(),
}).required()

export const updateBooksSchema = joi.object({
    title : joi.string().min(3).max(50),
    author : joi.string().min(3).max(50),
    publishedYear : joi.number().min(1500).max(new Date().getFullYear()),
    availableCopies: joi.number(),
}).required()