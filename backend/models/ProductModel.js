import mongoose from "mongoose";
import * as bcrypt from 'bcrypt';

const Schema = new mongoose.Schema({
    name : {type : String , required : true},
    description : {type : String , required : true},
    category : {type : mongoose.Schema.Types.ObjectId , ref: "category" , default : null},
    image_url : {type : String , required : true},
    rating : {type : Number , required : true , min : 1 , max : 5},
    calories : {type : Number , required : true , min : 1 , max : 3000},
    price : {type : Number , required : true}
} , {timestamps : true})

const ProductModel = mongoose.models.product || mongoose.model("product" , Schema);

export default ProductModel