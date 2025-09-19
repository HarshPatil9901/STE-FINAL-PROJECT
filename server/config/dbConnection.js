import mongoose from "mongoose";

const dbConnection = async () => {
    try {
        // MongoDB actual connection
        await mongoose.connect(process.env.MONGO_CONNECTION_STRING);
        console.log("Database connected successfully.");
    } catch (error) {
        console.error("Error connecting to database: ", error);
        process.exit(1);
    }
};

export default dbConnection;
