import mongoose from "mongoose"
import dotenv from "dotenv";
dotenv.config();

try {
        // await mongoose.connect("mongodb://127.0.0.1/ecommerce")
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Atlas order Connected Successfully");
} catch (error) {
        console.log(error);
        process.exit()
}

const DetailSchema = mongoose.Schema({
        name: String,
        // productid:new mongoose.Schema.Types.ObjectId,
        productid: mongoose.Schema.Types.ObjectId,
        price: Number,
        discount: { type: Number, min: 0, max: 99 },
        description: String,
        quantity: { type: Number, min: 1 },
        review: {
                type: Boolean,
                default: false,
                required: true
        },
        images: {
                type: [String],
        }

}, { _id: false })


const OrderSchema = mongoose.Schema({
        // userid: new mongoose.Schema.Types.ObjectId,
        userid: mongoose.Schema.Types.ObjectId,
        orderdetail: [DetailSchema],
        ordered: {
                type: Date,
                default: Date.now,
                required: true
        },
        razorpayOrderId: {
                type: String,
        },
        razorpayPaymentId: {
                type: String,
        },
        paymentStatus: {
                type: String,
                enum: ["pending", "paid", "failed"],
                default: "pending",
        },
        // statusHistory =[] status, date, admin user,
        // mail= 
        // purcse mail generate user ands admin
        // when auser crete new email  admin you have new user 
        // when product delievert mail  generte by user only
        // when order cancel by admin mail gerate to the user 
        // nodemail mailer     smtp 2fa    app password  , 

        
        orderStatus: {
                type: String,
                enum: ["pending", "confirmed", "shipped", "delivered", "cancelled"],
                default: "pending",
        },

        delivered: Date,
        shippingdetail: {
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

        }
})

const Orders = mongoose.model("orders", OrderSchema);

export default Orders;