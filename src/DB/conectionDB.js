import mongoose from "mongoose";

const checkConnectionDB = async()=>{
    await mongoose.connect('mongodb://127.0.0.1:27017/library')
    try{
        console.log("✅ Database connected successfully");
        
    }catch(error){
        console.log("❌ Database connection failed:");
    }
}

export default checkConnectionDB