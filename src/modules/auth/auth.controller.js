import { Router } from "express";
import * as authService from "./auth.service.js"
import * as authValidation from "./auth.validation.js"
import { isValid } from "../../middlewares/validation.middleware.js";
import { asyncHandler } from './../../utils/Error/async-handler.js';
const router = Router()
// Login 
router.post("/login" , isValid(authValidation.login) ,asyncHandler(authService.login))
export default router