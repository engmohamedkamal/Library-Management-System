import userModel from "../DB/models/user.model.js"
import { verifyToken } from "../utils/token/verifyToken.js"


export const authentication = async(req ,res ,next)=>{
    const {authorization} = req.headers
    
    const [prefix , token] = authorization.split(" ")  || [] 

    if (!prefix || !token) {
        throw new Error("token not exist",{ cause : 400})
    }
    if (prefix.toLowerCase() !== "bearer") {
        throw new Error("Invalid token prefix", { cause: 400 });
    }

    const decoded = await verifyToken({payload : token , SIGNATURE : process.env.ACCESS_TOKEN })

    const user = await userModel.findById( decoded.id ).select("-password")
    if (!user) {
        throw new Error("user not exist",{ cause : 400})
    }
    req.user = user

    next()
}