import mongoose from "mongoose";

const mongoURL = process.env.MONGODB_URL  as string;

if(!mongoURL){
    throw new Error("URL is not defined");
}


let cached = global.mongoose
if(!cached){
    cached = {
        conn:null,
        promise:null
    }
}


const connectDB = async()=>{
    if(cached.conn){
        console.log("Db connect");
        return cached.conn;
    }

    if(!cached.promise){
        cached.promise = mongoose.connect(mongoURL).then((con)=>con.connection)
    }

    try {

        const conn = await cached.promise;
        console.log("db connect")
        return conn

    } catch (error) {
        throw new Error("Error connecting to database");

    }
}

export default connectDB;
