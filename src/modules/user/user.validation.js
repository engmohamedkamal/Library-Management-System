import joi from"joi";

export const registerSchema = joi.object({
    name : joi.string().min(3).max(50).required(),
    email : joi.string().email({ tlds: { allow: true }, minDomainSegments: 2 }).required(),
    password : joi.string().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$')),
}).required()

export const loginSchema = joi.object({
    email : joi.string().email({ tlds: { allow: true }, minDomainSegments: 2 }).required(),
    password : joi.string().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$')),
}).required()