const mongoose= require("mongoose");

const connectDB= async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB-Successfully");
        
    } catch (error) {
        console.log("Error in connecting to DB", error);
    }
    
}

module.exports= connectDB