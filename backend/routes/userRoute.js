import express from "express"
import { CreateUser, GetUser } from "../controllers/UserController.js"

const userRouter = express.Router()


userRouter.post("/register" , CreateUser)
userRouter.get("/user-data" , GetUser)


export default userRouter