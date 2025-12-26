import mongoose from "mongoose";

export const connectToDB = async () => {
    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error("MONGO_URI is not defined");
    try {
        await mongoose.connect(uri, {dbName: "chatty"});
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Failed to connect to MongoDB", error);
        process.exit(1);
    }
};