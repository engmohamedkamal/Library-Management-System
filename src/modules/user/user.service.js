import bookModel from "../../DB/models/book.model.js"
import userModel, { userRole } from "../../DB/models/user.model.js"
import { compar } from "../../utils/hash/compar.js"
import { HASH } from "../../utils/hash/hash.js"
import { generalToken } from "../../utils/token/generateToken.js"


export const register = async(req,res,next)=>{
    const{name , email , password} = req.body

    //check email
    if (await userModel.findOne({email})) {
        throw new Error("email already exist",{ cause : 400})
    }
    //hashPassword
    const hash = await HASH({Plaintext : password , saltRounds : process.env.SALT_ROUNDS})

    // create user
    const user = await userModel.create({
        name,
        email,
        password: hash,
    });
    return res.status(201).json({message: "User registered successfully",user})
}

export const login = async(req,res,next)=>{
    const {email , password} = req.body

    //check email
    const user = await userModel.findOne({email})
    if (!user) {
        throw new Error("Email is wrong or already exists")
    }
    //compar password
    const match = await compar({Plaintext:password , cipherText : user.password})
    if (!match) {
        throw new Error("wrong password")
    }

    //access token
    const access_token = await generalToken({payload : {id:user._id ,role :user.role},
        secret : process.env.ACCESS_TOKEN,
        option : {expiresIn : 60 * 60}
    })

    //refresh token
    const refresh_token = await generalToken({payload : {id:user._id , email},
        secret : process.env.REFRESH_TOKEN,
        option : {expiresIn : "1y"}
    })
    const books = await bookModel.find();

    return res.status(201).json({message: "hello",access_token , refresh_token , books })
}

export const MyProfile = async(req , res , next)=>{
     return res.status(200).json({ message: "welcome", user: req.user });
}

