import connectDB from "./db/connection.js"
import ProductRouter from "./modules/product/product.controller.js"
import userRouter from "./modules/user/user.controller.js"
import authRouter from "./modules/auth/auth.controller.js"
import salesRouter from "./modules/sale/sale.controller.js"
import { globalError } from "./utils/Error/global-error.js"
const bootstrap =async(app ,express)=>{
    //parse req
    app.use(express.json())
    await connectDB()
    app.use('/product' , ProductRouter)
    app.use('/user' , userRouter)
    app.use('/sales' ,salesRouter)
    // auth user by admin
    app.use("/auth" ,authRouter)
    // call fun global error
    app.use(globalError)
}

export default bootstrap