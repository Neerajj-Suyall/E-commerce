import mongoose from "mongoose"
import dotenv from "dotenv";
dotenv.config();


try {
         // await mongoose.connect("mongodb://127.0.0.1/ecommerce")
        await mongoose.connect(process.env.MONGO_URI);
           console.log("MongoDB Atlas cart Connected Successfully");
} catch (error) {
        console.log(error);
        process.exit()
}





const OtpSchema = mongoose.Schema({
            email: {
                type: String,
                required: true,
                lowercase: true,
                trim: true
            },

               otp: {
        type: String,
        required: true
    },
    attempts: {
            type: Number,
            default: 0
        },
     maxAttempts: {
            type: Number,
            default: 5
        },

     ValidAt: {
        type: Date,
        default: Date.now,
        expires: 450
    },  

   



                                
}, {  timestamps: true })      

const Otp = mongoose.model("otp", OtpSchema);

export default Otp;