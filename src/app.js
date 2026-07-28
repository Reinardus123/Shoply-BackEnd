import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(cors({
    origin : "http://localhost:5173",
    credentials: true,
}));

app.use(express.json());

//SESSION

app.use(
    bodyParser.urlencoded({
        extended: true,
    })
);

app.use(cors());

app.use(express.json());
//Routes 
app.use("/api/auth", authRoutes);

app.use("/uploads", express.static("src/uploads"));

app.use("/categoryuploads", express.static("src/categoryuploads"));



export default app;