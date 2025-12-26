import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import http from "http";

import { connectToDB } from "./utils/db.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();
const httpServer = http.createServer(app);

app.use(cors(
    {
        origin: process.env.CLIENT_URL,
        credentials: true
    }
));
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/api/auth", authRoutes);

try {
    const PORT = process.env.PORT || 5000;
    await connectToDB();
    httpServer.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
} catch (error) {
    console.error("The server failed to start", error);
    process.exit(1);
}




