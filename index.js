import express from "express";
import dotenv from "dotenv";
import colors from "colors";
import cors from "cors";
import morgan from "morgan";
import testRouter from "./routes/testRoutes.js";
import userRouter from "./routes/authRoutes.js";
import authRouter from "./routes/authRoutes.js";
import restaurantRouter from "./routes/restaurantRoutes.js";
import categoryRouter from "./routes/categoryRoutes.js";
import foodRouter from "./routes/foodRoutes.js";
// import MongoDbConnection from "./config/mongoDB.js";

dotenv.config();

// MongoDbConnection();

const app = express();

const port = process.env.PORT || 5000;

//middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// app.get("/test",(req,res) => {
//     res.status(200).send("my router running");
    
// });
app.use("/test",testRouter);
app.use("/api/v1/auth",authRouter);
app.use("/api/v1/user", userRouter);
app.use("/api/v1/restaurant", restaurantRouter);
app.use("/api/v1/category", categoryRouter);
app.use("/api/v1/food", foodRouter);


app.listen(port,() => {
    console.log(`local server hitting port:${port}`.white.bgMagenta);
    
})