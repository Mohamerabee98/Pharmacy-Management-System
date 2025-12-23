import { Product } from "../../db/models/product.model.js";

export const addProduct = async (req, res, next) => {
  
    const { name, category, price, quantity, minQuantity, expireDate } =
      req.body;
    const existingProduct = await Product.findOne({ name: name.trim() });
    if (existingProduct) {
      return next(new Error("Product with this name already exists" , {cause:400}))
    }
    const NewProduct = await Product.create({
      name: name.trim(),
      category,
      price,
      quantity,
      minQuantity,
      expireDate,
    });

    return res.status(201).json({
      success: true,
      message: "Product added successfully",
      NewProduct,
    });
  }
export const getAllProduct = async (req, res, next) => {
  
    const products = await Product.find();
    if(!products) return next(new Error("products not found" , {cause:404}))

    return res.status(200).json({
      success: true,
      message: "getAll product successfully",
      products,
    });
  }
export const getProductByName = async (req, res, next) => {
  
    const { name } = req.query;

    if (!name){
    return next(new Error("Name is required" , {cause:400}))
    }
      
      

    const products = await Product.find({
      name: { $regex: name.trim(), $options: "i" },
    });

    if (!products.length)
        return next(new Error("No products found" , {cause:404}))


    return res.status(200).json({ success: true, products });
  }
export const UpdateProduct = async (req, res, next) => {
 
    const { id } = req.params;

    // check if exist data or No 
    if (Object.keys(req.body).length ===0) {
      return next(new Error("No data provided to update" , {cause:400}))
    }
    const product = await Product.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    if (!product) return next(new Error("Product not found" , {cause:404}))
    res.status(200).json({ message: "Product updated", product });
  }
export const deleteProduct = async (req, res, next) => {
  
    const { id } = req.params;
    const delProduct = await Product.findByIdAndDelete(id);

    if (!delProduct)
       return next(new Error("product not found" , {cause:404}))

    res.status(200).json({ message: "Product deleted" });
  }