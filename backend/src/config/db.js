import mongoose from "mongoose";

const connectDB = async () => {
    try {
        // process.env.MONGO_URI pulls the connection string from your .env file
        const conn = await mongoose.connect(process.env.MONGO_URI);

        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`❌ Database Connection Error: ${error.message}`);

        // Exit the Node.js process immediately with a failure code (1)
        process.exit(1);
    }
}

export default connectDB