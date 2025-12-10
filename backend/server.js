import express from "express"
import "dotenv/config"
import cors from "cors"
import { clerkMiddleware } from '@clerk/express'
import userRouter from "./routes/userRoute.js";
import connectDb from "./configs/Db.js";
import productRouter from "./routes/productRoute.js";

const app = express();
connectDb();
app.use(cors());
app.use(express.json())

// middelware
app.use(clerkMiddleware())

// routes
app.use("/api/auth" , userRouter);
app.use("/api/products" , productRouter)


app.listen(3000 , ()=>{
    console.log(`server is runing on port 3000`)
})