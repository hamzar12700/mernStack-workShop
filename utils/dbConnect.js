import mongoose from "mongoose";

export async function dbConnect(req,res) {
    try {
        let conn = await mongoose.connect('mongodb://localhost:27017/foodApp');
        console.log(conn.connection.host);
        
    } catch (error) {
        console.log(error.message);
    }
}