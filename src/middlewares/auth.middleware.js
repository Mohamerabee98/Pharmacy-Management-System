import jwt from 'jsonwebtoken';
import { User } from "../db/models/user.model.js";
export const isAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Mohamed ")){
      return next(new Error("Unauthorized, token missing" , {cause:401}))
    }
          
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token,process.env.SECRET_TOKEN);
    const user = await User.findById(decoded.id);
    if (!user){
      return next(new Error("Unauthorized, user not found" , {cause:401}))
    }
    req.user = user;

    next(); 
  } catch (error) {
    return next(error)

  }
};
