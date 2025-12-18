import jwt from "jsonwebtoken"

export const generalToken = async({payload , secret , option}={})=>{
    return jwt.sign(payload , secret , option)
}