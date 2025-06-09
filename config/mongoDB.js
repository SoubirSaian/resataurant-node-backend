import mongoose from "mongoose";


export default async function MongoDbConnection(){
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log(`Mongo connected sucessfull `,mongoose.connection.host);
        
    } catch (error) {
        console.log('Failed to connect db '.bgRed,error);
        
    }
}