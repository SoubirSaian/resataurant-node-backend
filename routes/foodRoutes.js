import express from "express";
import { createFoodApi, getAllFoodApi, getSingleFoodApi, getFoodByRestaurantApi, updateFoodApi, deleteFoodApi, placeOrderApi, orderStatusApi } from "../controller/foodController.js";
import authMiddleware from "../middleware/JwtAuthorization.js";
import adminAuthorization from "../middleware/adminMiddleware.js";

const foodRouter = express.Router();

foodRouter.post("/create", createFoodApi);
foodRouter.get("/all", getAllFoodApi);
foodRouter.get("/all/:foodId", getSingleFoodApi);
foodRouter.get("/restaurant/:id", getFoodByRestaurantApi);
foodRouter.get("/updateFood/:id", updateFoodApi);
foodRouter.get("/delete/:id", deleteFoodApi);
foodRouter.get("/placeorder", authMiddleware, placeOrderApi );
foodRouter.get("/orderStatus/:id", authMiddleware ,adminAuthorization, orderStatusApi );

export default foodRouter;