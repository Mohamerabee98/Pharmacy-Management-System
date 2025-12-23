import { User } from "./../../db/models/user.model.js";
import bcrypt from "bcrypt";
export const createUser = async (req, res, next) => {
  
    // get data from req
    const { name, email, password, role } = req.body;

    // check is Email Exist
    const isEmailExist = await User.findOne({ email });

    if (isEmailExist)
      return next(new Error("Email Already Exist" , {cause : 400}))
  
    const newUser = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 8),
      role,
    });
    return res
      .status(201)
      .json({ success: true, message: "User created Successfully", newUser });
  }

// getAllUsers
export const getAllUser = async (req, res, next) => {

    // get data from User model
    const users = await User.find().select("-password");
    if (users.length === 0)
      return next(new Error("Users not Found" , {cause:404}))
  
    return res.status(200).json({ success: true, users });
  }
// getUserByID
export const getUserByID = async (req, res, next) => {
 
    const { id } = req.params;
    const user = await User.findById(id).select("-password");
    if (!user)
      return next(new Error("user not Found" , {cause:404}))

    return res.status(200).json({ success: true, user });
  } 
// update User
export const updateUser = async (req, res, next) => {
 
    const { id } = req.params;
    const { name, email, password, role } = req.body;
    const user = await User.findOneAndUpdate(
      { _id: id },
      { name, email, password: await bcrypt.hash(password, 8), role },
      { new: true }
    ).select("-password");
    if (!user)
      return next(new Error("user not Found" , {cause:404}))
    return res
      .status(200)
      .json({ success: true, message: "user update successfully", user });
  } 
// delete User
export const deleteUser = async (req, res, next) => {
  
    const { id } = req.params;
    const user = await User.findByIdAndDelete(id);
    if (!user)
      return next(new Error("user not Found" , {cause:404}))
    return res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  }