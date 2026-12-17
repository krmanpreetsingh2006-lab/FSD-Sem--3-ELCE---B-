import mongoose from "mongoose";

export default connectDB = async () => {
    try {
        await mongoose.connect(" mongodb://127.0.0.1:27017/ems")
        console.log("Database connected successfully");
    } catch (error) {
        console.log("Database Not Connected");
    }
};