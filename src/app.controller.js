import checkConnectionDB from "./DB/conectionDB.js"
import userRouter from "./modules/user/user.controller.js"
import bookRouter from "./modules/book/book.controller.js"
import TransactionRouter from "./modules/Transaction/Transaction.controller.js"
import rateLimit from "express-rate-limit"


const bootstrap = async (app , express)=>{
    app.use(express.json())
    app.use("/user" , userRouter)
    app.use("/book" , bookRouter)
    app.use("/Transaction" , TransactionRouter)
    app.get("/",(req,res)=>res.status(200).json({message:"welcome om my app"}))
    await checkConnectionDB()
    app.use((req,res,next)=>{
       return res.status(404).json({message:`url not found ${req.originalUrl}`,statusCod:404})
    })

    const limiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	limit: 100,
	standardHeaders: 'draft-8', 
	legacyHeaders: false,
	ipv6Subnet: 56,
})


    app.use(limiter)
    app.use((err, req, res, next) => {
    console.error(err.stack)
    res.status(err["cause"] || 500).json({message : err.message,stack : err.stack, error : err})
})
}

export default bootstrap