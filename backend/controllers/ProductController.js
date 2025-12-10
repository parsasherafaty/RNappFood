import CategoryModel from "../models/CategoryModel.js";
import ProductModel from "../models/ProductModel.js"

export const get_products = async (req,res)=>{
    try {
        const products = await ProductModel.find()
        res.json({success : true , products})
    } catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).json({
          success: false,
          message: "Server error. Could not fetch products.",
        });
    }
}

export const get_categories = async (req,res)=>{
    try {
        const categories = await CategoryModel.find({})
        console.log(categories)
        res.json({success : true , categories})
    } catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).json({
          success: false,
          message: "Server error. Could not fetch products.",
        });
    }
}