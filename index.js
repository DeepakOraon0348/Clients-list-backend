import express from "express";
import cors from "cors";
import "./src/db.js";
import clintRoutes from "./src/routes/clintRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use("/api", clintRoutes);

app.listen(4000, () => {
  console.log("server is runing on the port: 4000;");
});