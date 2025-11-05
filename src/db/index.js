import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";


const connectDB=async()=>{                                                      //DB IS IN ANOTHER CONTINENT DATA AANE MEIN SAMAY LAGEGA
    try {
        const connectionInstance=await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)             //DB CONNECTION MEIN ERROR AA SAKTA HEIN 
        console.log(`\n MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`);
    } catch (error) {
        console.log("ERROR :: ",error);
        process.exit(1);
    }
}


export default connectDB