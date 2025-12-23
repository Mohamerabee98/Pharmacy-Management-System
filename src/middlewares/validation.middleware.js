export const isValid = (schema)=>{

  try {
      return (req,res,next)=>{
            // valid
            const result = schema.validate(req.body , {abortEarly : false})
            // case fail 
            if(result.error){
                let messages = result.error.details.map((obj)=> obj.message)
                // global error handling
                return next(new Error(messages , {cause :400}))
            }
            // case success
            return next()
    }
  } catch (error) {
    return next(error)
  }
}