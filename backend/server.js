import "dotenv/config";

import express from "express";
import mongoose from "mongoose";
import taskRoutes from "./routes/taskRoutes.js";
import cors from "cors";

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World from Express!");
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(port, () => {
      console.log(`Server running at ${port}`);
    });
  })
  .catch((err) => {
    console.error("MongoDb connection error:", err);
    process.exit(1);
  });

app.use("/api/tasks", taskRoutes);
