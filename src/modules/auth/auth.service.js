import { User } from "./../../db/models/user.model.js";
import bcrypt from "bcrypt";
import  jwt  from 'jsonwebtoken';
export const login = async (req, res, next) => {
 
    // get data from req
    const { email, password } = req.body;
    // check if email exist
    const user = await User.findOne({ email });
    if (!user)
      return next(new Error(" user not Found" , {cause :404}))
    // chick password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return next(new Error("invalid password" , {cause :401}))
     
    const token = jwt.sign(
      { id: user._id, role: user.role }, 
      process.env.SECRET_TOKEN,               
      { expiresIn: "1y" }              
    );
    return res
      .status(200)
      .json({
        success: true,
        message: "Login successful",
        token
      });
  }
