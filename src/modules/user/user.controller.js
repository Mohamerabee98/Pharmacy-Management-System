import { Router } from "express";
import * as userService from "./user.services.js"
import { isAuth } from "../../middlewares/auth.middleware.js";
import { isAdmin } from "../../middlewares/admin.middleware.js";
import { asyncHandler } from "../../utils/Error/async-handler.js";
const router = Router()

// routes for User
router.post("/create", isAuth,isAdmin,asyncHandler( userService.createUser));
router.get("/getAllUser", isAuth,isAdmin, asyncHandler(userService.getAllUser));
router.get("/getUserByID/:id",isAuth,isAdmin, asyncHandler(userService.getUserByID));
router.put("/updateUser/:id", isAuth,isAdmin, asyncHandler(userService.updateUser));
router.delete("/deleteUser/:id", isAuth,isAdmin, asyncHandler(userService.deleteUser));
export default router