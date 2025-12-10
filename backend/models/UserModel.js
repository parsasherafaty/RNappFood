import mongoose from "mongoose";
import * as bcrypt from 'bcrypt';

const Schema = new mongoose.Schema({
    name : {type : String , required : true},
    email : {type : String , required : true},
    password : {type : String , required : true , minlength : 8}
} , {timestamps : true})

Schema.pre("save" , async function(next) {
    if(!this.isModified("password")){
        return next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password , salt);
    return next();
})

const userModel = mongoose.models.user || mongoose.model("user" , Schema)

export default userModel