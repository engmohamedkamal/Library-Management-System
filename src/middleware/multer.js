import multer from "multer"


export const upload = ()=>{
    const storage = multer.memoryStorage({ })
    const upload = multer({storage})
    return upload
}