import express from "express";
import db from ".data/db.js";
const PORT = 3321;
const app = express();
app.use(express.json());



app.listen(PORT, () => {});
console.log("Server runs");