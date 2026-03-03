import dotenv from "dotenv";
import mongoose from "mongoose";
dotenv.config();

const connectDB = async(): Promise<void> => {
  try {
    const mongoURI = process.env.MONGO_URI || "";
    await mongoose.connect(mongoURI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.log("MongoDB connection error:", error);
    throw error;
  }
}

export default connectDB;