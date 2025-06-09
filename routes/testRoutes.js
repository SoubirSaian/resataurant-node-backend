import express from "express";
import { testOperation } from "../controller/testController.js";
import testMiddleware from "../middleware/test.js";

const testRouter = express.Router();

testRouter.get("/login",testMiddleware, testOperation);

export default testRouter;