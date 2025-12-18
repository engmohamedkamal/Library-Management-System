
export const validation = (schema)=>{
    return (req,res,next)=>{
        const data = schema.validate(req.body,{abortEarly : false})
        if (data?.error) {
            return res.status(404).json({error: data.error})
        }
        return next()
    }
}