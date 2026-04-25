import express from "express"
import dotenv from 'dotenv'
import router from "./Routes/userRoutes.js";
import { dbConnect } from "./utils/dbConnect.js";

dotenv.config()


let app = express();

// app.use(express.json/())
app.use(express.urlencoded({ extended: true }));

app.use('/api/users',router)

let PORT = process.env.PORT || 5000
dbConnect()

app.listen(PORT, ()=>{
    console.log(`server shi se chl rha ha ${PORT}`);
})