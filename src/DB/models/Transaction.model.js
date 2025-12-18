import mongoose , { Schema } from "mongoose";

export const statusRole = {
    borrowed : "borrowed",
    returned : "returned"
}



const TransactionSchema = new mongoose.Schema({

    userId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required: true,
    },
    bookId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Book",
        required: true,
    },
    borrowDate : {
        type : Date,
        default : Date.now,
        required: true,
    },
    returnDate : {
        type : Date
    },
    status:{
        type : String,
        enum : Object.values(statusRole),
        required : true
    },
},{})

const TransactionModel = mongoose.model.Transaction || mongoose.model("Transaction" , TransactionSchema)

export default TransactionModel