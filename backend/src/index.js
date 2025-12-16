import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import router from "./router/createStudentRouter.js";
// import studentGetRouter from "./router/getSudentDetailRouter.js";

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(
    "mongodb+srv://ayanraza087:ayanraza087@mern-blog.efswfvw.mongodb.net/"
  )
  .then(() => {
    console.log("Database is connected");
  })
  .catch((err) => {
    console.log(console.error(err));
  });
app.use("/api", router);
// app.use("/api", studentGetRouter);

app.get("/", (req, res) => {
  res.send("Hii this side ayan");
});
app.listen(5000, () => {
  console.log(`Server start on http://localhost:5000`);
});
