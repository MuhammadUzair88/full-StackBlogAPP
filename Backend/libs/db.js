import mongoose from "mongoose";

const DBCon = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MONGODB IS CONNECTED");
  } catch (error) {
    console.log("❌ MONGODB CONNECTION ERROR:", error.message);
    process.exit(1); // Exit the app if DB connection fails
  }
};

export default DBCon;
