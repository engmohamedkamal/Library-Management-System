import joi from "joi";


export const borrowSchema =joi.object({
    bookId : joi.string().required()
})