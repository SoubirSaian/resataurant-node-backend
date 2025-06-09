import express from "express";
import authMiddleware from "../middleware/JwtAuthorization";
import { createRestaurantController, deleteRestaurantById, getRestaurantById, getRestaurantController } from "../controller/restaurantController";

const restaurantRouter = express.Router();

restaurantRouter.post("/create", authMiddleware, createRestaurantController);
restaurantRouter.get("/allRestaurant", authMiddleware, getRestaurantController);
restaurantRouter.get("/allRestaurant/:id", authMiddleware, getRestaurantById);
restaurantRouter.delete("/deleteRestaurant/:id", deleteRestaurantById);

export default restaurantRouter;