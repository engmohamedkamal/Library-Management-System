import { Router } from "express";
import { authentication } from "../../middleware/authentication.js";
import * as BS  from "./book.service.js";
import * as BV from "./book.validation.js";
import { validation } from "../../middleware/validation.js";
import { authorization } from "../../middleware/authorization.js";
import { userRole } from "../../DB/models/user.model.js";
import { upload } from "../../middleware/multer.js";

const bookRouter = Router()

bookRouter.post("/addBooks",validation(BV.addBooksSchema),authentication,authorization(userRole.superAdmin),BS.addBooks)
bookRouter.get("/",authentication,BS.listAllBooks)
bookRouter.put("/updateBook/:id",validation(BV.updateBooksSchema),authentication,authorization(userRole.admin,userRole.superAdmin),BS.updateBook)
bookRouter.put("/DeleteBook/:id",authentication,authorization(userRole.superAdmin),BS.DeleteBook)
bookRouter.post(
    "/add-books-file",
    authentication,
    authorization(userRole.admin,userRole.superAdmin),
    upload().single("file"),   
    BS.addBooksFromFile
);

export default bookRouter