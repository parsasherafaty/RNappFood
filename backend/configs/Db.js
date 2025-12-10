import mongoose from "mongoose"

const connectDb = ()=>{
    try {
        mongoose.connect(`${process.env.MONGODB_URL}/NativeFood`).then(()=>{
            console.log("Database connected")
        })
    } catch (error) {
        console.log(error)
    }
}

export default connectDb