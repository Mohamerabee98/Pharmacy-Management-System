import { Router } from "express";
import * as productService from "./product.service.js"
import { isAuth } from "../../middlewares/auth.middleware.js";
import { isAdmin } from "../../middlewares/admin.middleware.js";
import { asyncHandler } from './../../utils/Error/async-handler.js';
const router = Router()

// route ==> product/add
// add product
router.post("/add" ,isAuth,isAdmin, asyncHandler(productService.addProduct))
// getAllProducts
router.get('/getAllProduct' ,isAuth, asyncHandler(productService.getAllProduct))
// getProductByID
router.get('/search' ,isAuth, asyncHandler(productService.getProductByName))
// updateProduct
router.patch('/UpdateProduct/:id' ,isAuth,isAdmin, asyncHandler(productService.UpdateProduct))
// softDeleteProduct
router.delete('/deleteProduct/:id' ,isAuth,isAdmin, asyncHandler(productService.deleteProduct))
export default router