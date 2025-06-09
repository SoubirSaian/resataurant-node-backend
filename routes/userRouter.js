import express from "express";
import { deleteUserController, getUserController, resetPasswordController, updatePasswordController, updateUserController } from "../controller/userController.js";
import authMiddleware from "../middleware/JwtAuthorization.js";


const userRouter = express.Router();

userRouter.get("/getUser", authMiddleware, getUserController);
userRouter.put("/updateUser", authMiddleware, updateUserController);
userRouter.put("/updatePassword",authMiddleware,updatePasswordController);
userRouter.put("/resetPassword",authMiddleware,resetPasswordController);
userRouter.put("/deleteUser/:id",authMiddleware,deleteUserController);

export default userRouter;