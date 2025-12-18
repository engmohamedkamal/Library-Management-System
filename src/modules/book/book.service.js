import bookModel from "../../DB/models/book.model.js"
import csv from "csv-parser";
import { Readable } from "stream";


export const addBooks = async(req,res,next)=>{
    const {availableCopies , publishedYear , author , title } = req.body
    if (await bookModel.findOne({title})) {
        throw new Error("book already exists",{cause:404})
    }
    const books = await bookModel.create({
        author,
        title,
        publishedYear,
        availableCopies
    })
    return res.status(201).json({message: "book add successfully",books})
}

export const addBooksFromFile = async (req, res, next) => {
    if (!req.file) {
        throw new Error ("No file uploaded",{cause:400})
    }

    const results = [];

    const stream = Readable.from(req.file.buffer);

    stream
        stream
        .pipe(csv({ separator: "\t" }))
        .on("data", (row) => {
            results.push(row);
        })
        .on("end", async () => {
            let booksToInsert = [];

            for (const row of results) {
                const { title, author, publishedYear, availableCopies } = row;

                const exists = await bookModel.findOne({ title });
                if (exists) continue;

                booksToInsert.push({
                    title,
                    author,
                    publishedYear: Number(publishedYear),
                    availableCopies: Number(availableCopies)
                });
            }

            if (booksToInsert.length === 0) {
                return res.status(200).json({message: "No new books to add"});
            }

            const insertedBooks = await bookModel.insertMany(booksToInsert);

            return res.status(201).json({
                message: "Books added successfully",
                insertedBooks
            });
        });

}

export const  listAllBooks = async(req,res,next)=>{
    const { sort } = req.query

    let sortOption  = {}

    if (sort === "title") {
        sortOption.title =1
    } else if(sort === "publishedYear") {
        sortOption.publishedYear =1
    }else if(sort === "author"){
        sortOption.author =1
    }

    const books = await bookModel.find().sort(sortOption)

    return res.status(201).json({message: "welcome",books})
}

export const updateBook = async(req,res,next)=>{
    const {id} = req.params

    const updatedData = req.body;

    const updatedBook = await bookModel.findByIdAndUpdate(id, updatedData, { new: true  });

    return res.status(201).json({message: "update done",updatedBook})

}

export const DeleteBook = async(req,res,next)=>{
    const {id} = req.params


    const deletedBook = await bookModel.findByIdAndUDelete(id);

    if (!deletedBook) {
        return res.status(404).json({ message: "Book not found" });
    }

    return res.status(201).json({message: "deleted successfully"})

}