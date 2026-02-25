import express from "express";
import dotenv from "dotenv";
import path from "path";
import cors from "cors";


import { connectDB } from "./config/db.js";

import productRoutes from "./routes/product.route.js";
 
dotenv.config();

  
const app = express(); 

app.use(cors({
  origin: ["http://localhost:5173"],
  methods: ["*"],
  credentials: true
}));

const PORT = process.env.PORT || 5000;

const __dirname = path.resolve();

app.use(express.json()); // allows us to accept JSON data in the req.body

app.use("/api/products", productRoutes);

 
 
app.listen(PORT, () => {
	connectDB();
	console.log("Server started at http://localhost:" + PORT);
});
