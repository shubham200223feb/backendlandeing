import express from "express";
import dotenv from "dotenv";
import database from "./lib/database.js";
dotenv.config();
import cors from "cors"
const app = express();
const port = process.env.PORT;
app.use(express.json())
app.use(cors({
    origin:"https://landeingpagefrontend.onrender.com",
    methods:["GET","POST","PUT","DELETE"],
    credentials:true
}))
import feedback from "./Router/feedback.js"
import account from "./Router/account.js"
app.use("/api",feedback);
app.use("/api",account);
app.listen(port,async()=>{
    await database()
    console.log("server is listeing at port 3000")
})