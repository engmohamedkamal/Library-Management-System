import bookModel from "../../DB/models/book.model.js"
import TransactionModel from "../../DB/models/Transaction.model.js";


export const  borrowBook = async(req,res,next)=>{

    const userId = req.user.id;
    const {bookId} = req.body

    const book = await bookModel.findById(bookId)
    if(!book){
        return res.status(404).json({ message: "Book not found" });
    }
    const updatedBook = await bookModel.findOneAndUpdate(
    { _id: bookId, availableCopies: { $gt: 0 } },  
    { $inc: { availableCopies: -1 } },
    { new: true }
    );
    if (!updatedBook) {
        throw new Error("No copies available")
    }
    const transaction = await TransactionModel.create({
            userId: userId,
            bookId: bookId,
            status: "borrowed"
        });
    await book.save()
    return res.status(201).json({message: "Book borrowed successfully",transaction})


}

export const  returnBook = async(req,res,next)=>{

    const  transactionId = req.params.id;
    const userId = req.user.id;

    const transaction = await TransactionModel.findOne({
        _id: transactionId,
        userId: userId
    })

    if(!transaction){
        return res.status(404).json({ message: "Transaction not found" });
    }

    if (transaction.status === "returned") {
        return res.status(400).json({ message: "Book already returned" });
    }

    transaction.status = "returned";
    transaction.returnDate = new Date();

    await transaction.save();

    await bookModel.findByIdAndUpdate(
        transaction.bookId,
        { $inc: { availableCopies: 1 } }
    );

    return res.status(200).json({message: "Book returned successfully",transaction})

}

export const getUserTransactions  = async(req,res,next)=>{

    const userId = req.user.id

    const transaction = await TransactionModel.find({userId , status: "borrowed"})
    .populate("bookId")
    .sort({createdAt: -1})

    if (transaction.length == 0) {
        return res.status(200).json({ message: "No transactions found for this user" });
    }

    return res.status(200).json({message: "User transactions fetched successfully",transaction})
}

export const getAllTransactions  = async(req,res,next)=>{

    const transaction = await TransactionModel.find({ status: "borrowed"})
    .populate("bookId")
    .populate("userId" , "name email")
    .sort({createdAt: -1})
    

    if (transaction.length == 0) {
        return res.status(200).json({ message: "No transactions found for this user" });
    }

    return res.status(200).json({message: "User transactions fetched successfully",transaction})
}