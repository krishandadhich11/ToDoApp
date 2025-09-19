import mongoose from "mongoose";
import { config } from "./config.ts";


const connectDB = async () => {
   
    try{ 
         mongoose.connection.on('connected', () =>{
            console.log("Connected to database Successfully")
        });

        mongoose.connection.on('error', () => {
            console.log("Eroor in connecting to database", err);

        });
        
        await mongoose.connect(config.databseURL as string);

       
} catch(err){
    console.error("Failed to connect to database", err);
    process.exit(1);
}
};

export default connectDB;

