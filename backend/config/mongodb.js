import mongoose from "mongoose";

export const connectDb = async ()=>{
    try {
        const conn = await mongoose.connect(`${process.env.MONGODB_URL}/bookNative`);
        console.log(`Database connected on ${conn.connection.host}`)
    } catch (error) {
        console.log(error)
    }
}