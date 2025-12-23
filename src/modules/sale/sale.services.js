import { Product } from "../../db/models/product.model.js";
import { Sale } from './../../db/models/sale.model.js';

export const addSale = async (req, res, next) => {

 
      const { items } = req.body;
    const userId = req.user ? req.user._id : null;

    if (!items || items.length === 0) {
        return next(new Error("No items provided" , {cause:400}))
    }

    let totalPrice = 0;


    const saleItems = await Promise.all(
      items.map(async (item) => {
        const product = await Product.findById(item.productId);
        if (!product) throw new Error(`Product not found: ${item.productId}`);
        if (item.quantity > product.quantity) throw new Error(`Not enough stock for ${product.name}`);

        product.quantity -= item.quantity;
        await product.save();

        totalPrice += product.price * item.quantity;

        return {
          productId: product._id,
          name: product.name,
          price: product.price,
          quantity: item.quantity,
        };
      })
    );

    const newSale = await Sale.create({ items: saleItems, totalPrice, soldBy: userId });
   return res.status(201).json({ success: true, sale: newSale });

  }


export const getSalesForRole = async (req, res) => {
 
     
    let sales;

    if (req.user.role === "admin") {
     // Admin sales
      sales = await Sale.find().populate("soldBy", "name email").sort({ soldAt: -1 });
    } else {
      // Pharmacist Sales 
      sales = await Sale.find({ soldBy: req.user._id }).populate("soldBy", "name email").sort({ soldAt: -1 });
    }

   return  res.status(200).json({ success: true, sales });
  }