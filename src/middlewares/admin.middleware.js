
export const isAdmin = (req, res, next) => {
  try {
    if (!req.user) {
    
      return next(new Error("Unauthorized" , {cause:401}))
    }

    if (req.user.role !== "admin") {
      return next(new Error("Forbidden: Admins only" , {cause:403}))
    }
    next();
  } catch (error) {
      return next(error)
  }
};
