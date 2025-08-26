
import mongoose from "mongoose";

// MongoDB connection
const conncetDB = async () => {
     const mongoURI = 'mongodb://localhost:27017/people'; 
      mongoose.connect(mongoURI)
    .then(() => console.log("✅ MongoDB connected"))
    .catch(err => console.error("❌ MongoDB connection error:", err));  
}

export default conncetDB;