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

const Otpmodel = mongoose.Schema({
            otp: {
        type: String,
        required: true
    },

     ValidAt: {
        type: Date,
        default: Date.now,
        expires: 300
    },
                                
},{ timestamps: true });



const OtpSchema = mongoose.Schema({
            email: {
                type: String,
                required: true,
                lowercase: true,
                trim: true
            },

            registerotp:Otpmodel,
            
            resetPassword:Otpmodel,

                                
}, {_id:false})      

const Otp = mongoose.model("otp", OtpSchema);

export default Otp;