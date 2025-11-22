import mongoose from "mongoose";

const connectDb = async () => {
  try {
    console.log("🚀 Attempting to connect to MongoDB...");
    const uri = process.env.MONGO_URI;
    if (!uri) {
      console.error("❌ No MONGO_URI found in .env");
      return;
    }

    const conn = await mongoose.connect(uri);
    console.log(`✅ Connected To Database: ${conn.connection.host}`);
  } catch (e) {
    console.error("❌ Database connection error:", e.message);
    process.exit(1);
  }
};

export default connectDb;

