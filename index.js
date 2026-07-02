import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { schema } from "./src/model/model.js";

const app = express();
dotenv.config();

const port = process.env.PORT;

mongoose
  .connect(process.env.mongoURL)
  .then(() => {
    console.log("MongoDB connected Successfully");
    schema.create({
      name: "Adi",
      place: "Bijnor",
    });
  })
  .catch((err) => {
    console.error("Error in connecting MongoDB", err);
  });

app.get("/", (req, res) => {
  res.send("Hello There");
  console.log("Hi everyone");
});

app.listen(port, () => {
  console.log(`Server is listening on ${port}`);
});
