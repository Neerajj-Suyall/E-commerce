import mongoose , { Types } from "mongoose"
import dotenv from "dotenv";
dotenv.config();


try {
        await mongoose.connect(process.env.MONGO_URI);
        //    console.log("MongoDB Atlas user Connected Successfully");
} catch (error) {
        console.log("MongoDB Connection Error:", error.message);

        console.log(error);
        process.exit()
}

const AddressSchema = mongoose.Schema({
                name: String,
                city: String,
                state: String,
                address: String,
                zip: {
                        type: String,
                        max: 6
                },
                phoneNo: {
                        type: String,
                        maxlength: 10,
                        minlength: 8,
                },

        }, {_id:false})

const UserSchema = mongoose.Schema({
        name: String,
        phoneNo: {
                        type: String,
                        maxlength: 10,
                        minlength: 8,
                },
        dateofBirth: String,
        email: String,
        admin : Boolean,
        password: {
                        type: String,
                        max:20,
                        min: 8,
                }, 
        emailVerify:{type:Boolean,
                default:false
        },    
        address: [AddressSchema],
        defaultAddress: AddressSchema,
},{  timestamps: true })

const User = mongoose.model("users", UserSchema);

export default User;