import mongoose , { Schema } from "mongoose";

const bookSchema = new mongoose.Schema({

    title:{
        type : String,
        required : true,
    },
    author:{
        type : String,
        required : true,
    },
    publishedYear:{
        type : Number,
        required : true,
    },
     availableCopies:{
        type : Number,
        required : true,
        default : 1
    },

},{
    timestamps: true
})

const bookModel = mongoose.model.Book || mongoose.model("Book",bookSchema)

export default bookModel