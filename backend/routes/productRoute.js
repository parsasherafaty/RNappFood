import express from "express"
import { get_categories, get_products } from "../controllers/ProductController.js";


const productRouter = express.Router();

productRouter.get("/" , get_products)
productRouter.get("/categories" , get_categories)


export default productRouter