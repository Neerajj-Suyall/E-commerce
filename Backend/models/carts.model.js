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

const cartDataSchema = mongoose.Schema({
        // productid:new mongoose.Schema.Types.ObjectId ,
        productid: mongoose.Schema.Types.ObjectId ,
        quantity:{type:Number} ,
}, {_id:false})

const CartSchema = mongoose.Schema({
                                // userid: new mongoose.Schema.Types.ObjectId,
                                userid:  mongoose.Schema.Types.ObjectId,
                                cartData: [cartDataSchema],
})      

const Carts = mongoose.model("carts", CartSchema);

export default Carts;