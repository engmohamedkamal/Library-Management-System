import mongoose , { Schema } from "mongoose";

export const userRole = {
    member : "member",
    admin : "admin",
    superAdmin : "superAdmin"
}
const userSchema = new mongoose.Schema({

    name:{
        type : String,
        require : true,
    },
    email:{
        type : String,
        require : true,
        unique : true,
        trim: true
    },
    password:{
        type : String,
        require : true,
    },
    role:{
        type : String,
        enum :  Object.values(userRole),
        default : userRole.member
    }
},{
    timestamps: true
})

const userModel =  mongoose.model.User || mongoose.model("User",userSchema)

export default userModel