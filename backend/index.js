import express from "express";
import 'dotenv/config';
import authRouter from "./routes/auth.js";
import { connectDb } from "./config/mongodb.js";
import bookRouter from "./routes/book.js";
import cors from "cors"


const server = express();
const port = process.env.PORT || 3000;
connectDb();

server.use(express.json());
server.use(cors());
server.use(express.urlencoded({extended : false}));

server.use("/api/auth" , authRouter);
server.use("/api/books" , bookRouter)


server.listen(port , ()=>{
    console.log(`server running on port ${port}`);
})