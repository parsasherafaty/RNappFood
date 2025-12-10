import mongoose from "mongoose";
import * as bcrypt from 'bcrypt';

const Schema = new mongoose.Schema({
    name : {type : String , required : true},
    price : {type : Number , required : true},
    type : {
        type : String,
        enum : ["size" , "bread" , "sauce"],
        default : "none",
    }
} , {timestamps : true})

const ExtrasModel = mongoose.models.extras || mongoose.model("extras" , Schema);

export default ExtrasModel