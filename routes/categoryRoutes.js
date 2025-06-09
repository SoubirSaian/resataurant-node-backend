import express from "express";
import { createCategoryApi, deleteCategoryApi, getAllCategoryApi, updateCategoryApi } from "../controller/categoryController";

const categoryRouter = express.Router();

categoryRouter.post("/create", createCategoryApi);
categoryRouter.get("/allCategory", getAllCategoryApi)

categoryRouter.put("/update/:cateId", updateCategoryApi);
categoryRouter.delete("/delete/:categoryId", deleteCategoryApi);

export default categoryRouter;