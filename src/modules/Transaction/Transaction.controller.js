import { Router } from "express";
import * as TS from "./Transaction.service.js";
import { authentication } from "../../middleware/authentication.js";
import * as TV from "./Transaction.validation.js";
import { validation } from "../../middleware/validation.js";
import { authorization } from "../../middleware/authorization.js";
import { userRole } from "../../DB/models/user.model.js";


const TransactionRouter = Router()

TransactionRouter.post("/borrow",validation(TV.borrowSchema),authentication,TS.borrowBook)
TransactionRouter.post("/returnBook/:id",authentication,TS.returnBook)
TransactionRouter.get("/getUserTransactions",authentication,TS.getUserTransactions)
TransactionRouter.get("/getAllTransactions",authentication,authorization(userRole.admin,userRole.superAdmin),TS.getAllTransactions)





export default TransactionRouter