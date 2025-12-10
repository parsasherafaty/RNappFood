import mongoose from "mongoose";
import * as bcrypt from 'bcrypt';

const Schema = new mongoose.Schema({
    name : {type : String , required : true , unique : true},
    description : {type : String , required : true},
} , {timestamps : true})

const CategoryModel = mongoose.models.category || mongoose.model("category" , Schema)

export default CategoryModel