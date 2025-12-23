import { Router } from "express";
import * as saleServices from "./sale.services.js"
import { isAuth } from './../../middlewares/auth.middleware.js';
import { asyncHandler } from './../../utils/Error/async-handler.js';
const router = Router()


router.post('/add' ,isAuth, asyncHandler(saleServices.addSale))
router.get('/getSales' ,isAuth, asyncHandler(saleServices.getSalesForRole))

export default router