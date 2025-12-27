import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import http from "http";
dotenv.config();
import cors from "cors";




import { connectDB } from "./lib/db.js";
import { initSocket } from "./lib/socket.js";

import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";
connectDB();

const app = express();
const server = http.createServer(app);
initSocket(server);

const PORT = process.env.PORT || 4000;

// Increase payload size limit for image uploads (base64 images can be large)
app.use(express.json({ limit: '50mb' })); // To parse the incoming requests with JSON payloads
app.use(express.urlencoded({ limit: '50mb', extended: true })); // To parse incoming requests with urlencoded payloads
app.use(cookieParser());

// CORS configuration - must be before routes
app.use(
	cors({
		origin: [process.env.FRONTEND_URL, "http://localhost:5173"],
		credentials: true,
		methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
		allowedHeaders: ['Content-Type', 'Authorization', 'Cookie'],
		exposedHeaders: ['Set-Cookie'],
		preflightContinue: false,
		optionsSuccessStatus: 204
	})
);

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

app.get("/", (req, res) => {
  res.send("API is running...");
});



server.listen(PORT, () => {
  console.log(`Server is running on PORT : ${PORT}`);
  
});


