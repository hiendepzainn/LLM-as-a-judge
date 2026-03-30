import dotenv from "dotenv";
import express from "express";
import { postEvaluate } from "./controller.js";

const app = express();
const port = 3000;
app.use(express.json());
dotenv.config({ quiet: true });

app.post("/evaluate", postEvaluate);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
