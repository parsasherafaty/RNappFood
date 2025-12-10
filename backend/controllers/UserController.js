import userModel from "../models/UserModel.js"


export const CreateUser = async (req,res)=>{
    try {
        const {name , email , password} = req.body;
        if(!name || !email || !password){
            res.json({success : false , message : "invalid data"})
        }
        const existUser = await userModel.findOne({email})
        if(existUser){
            res.json({success : false , message : "user already exists"})
        }else{
            const user = await userModel.create({name , email , password});
            res.json({success : true , user})
        }
    } catch (error) {
        console.log(error)
    }
}


export const GetUser = async (req,res)=>{
    try {
        const {email} = req.query;
        const user = await userModel.findOne({email});
        if (user){
            res.json({success : true , user})
        }else{
          res.json({success : false , message : "user not found"})  
        }
    } catch (error) {
        console.log(error)
    }

}