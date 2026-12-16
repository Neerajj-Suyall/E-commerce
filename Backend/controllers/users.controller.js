import User from "../models/users.model.js";
import Orderlists from "../models/orders.model.js";
import cartsdb from "../models/carts.model.js";
import { gernateToken } from "../middleware/auth.middleware.js"
import Otp from "../models/otp.model.js";
import { authadminLogin, gernateadminToken } from "../middleware/adminAuth.middleware.js"
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import sendMail from "../utils/sendMail.js";

const login = async (req, res) => {
        let loginInfo = {
                "msg": "Success Login",
                "success": true,
                "data": null
        }

        let loginError = {
                "msg": "email/password something wrong",
                "success": false,
                "data": null
        }

        if (req.body == null) {
                res.json(loginError).end()
                return
        }
        if (req.body.email < 10) {
                res.json(loginError).end()
                return
        }
        if (req.body.password < 8) {
                res.json(loginError).end()
                return
        }


        // const data = {
        //         email: req.body.email,
        //         password: req.body.password,
        // }


        // //mongodb
        // const result = await User.findOne(data, { _id: 1, name: 1, admin: 1 });

        //   await sendMail(
        // `Neerajjsuyall1@gmail.com`,                                   // to
        // "Welcome to My E-Commerce Project 🎉 Registration successful",                        // subject
        // `
        //         <div style="font-family: Arial, sans-serif; max-width: 520px; margin: auto; border: 1px solid #fde68a; border-radius: 12px; overflow: hidden;">
        //                 <div style="background: #d97706; color: #ffffff; padding: 20px; text-align: center;">
        //                         <h2 style="margin: 0;">Welcome to My Store</h2>
        //                 </div>
        //                 <div style="padding: 24px; color: #44403c;">
        //                         <p style="font-size: 16px;">Hello <b>champa</b>,</p>
        //                         <p>Your account has been created successfully. You can now log in and start shopping.</p>
        //                         <p style="margin-top: 24px; font-size: 13px; color: #78716c;">
        //                                 If you did not create this account, please ignore this email.
        //                         </p>
        //                 </div>
        //         </div>` // msg
        // );       

        let password = req.body.password;


        //mongodb
        const result = await User.findOne({ email: req.body.email }, { _id: 1, name: 1, admin: 1, password: 1, });
        const isMatch = await bcrypt.compare(
                req.body.password,
                result.password);






        console.log("login result", result);
        console.log("isMatch", isMatch);

        if (result === null || result?.admin === true || isMatch == false) {
                console.log("null");
                res.status(403).json([loginError]).end();
                return;
        }
        console.log("req.body = ", result?.admin == true);
        // console.log( result._id.toString());
        // console.log(result.name);







        const payload = {
                // email: req.body.email
                name: result.name,
                id: result._id.toString()
        }

        const token = gernateToken(payload);
        console.log(token);

        loginInfo.data =  
                {name : await result.name , 
                admin: await result.admin } ;
                
        res.status(200).cookie("userauth", token, {
                httpOnly: true,
                sameSite: "none",
                secure: true,
        }).json([loginInfo]).end();
}

const registration = async (req, res) => {
        console.log("mAI REGISTER");

        let registerInfo = {
                "msg": "register sucessfully",
                "success": true,
                "data": {
                        "Result": "user register success fully"
                }
        }

        let registerError = {
                "msg": "registration error",
                "success": false,
                "data": null
        }
        console.log(req.body);
        if ((req.body == null) ||
                (req.body.name == null) ||
                (req.body.email == null) ||
                (req.body.phoneNo == null) ||
                (req.body.password == null) ||
                (req.body.dateofBirth == null) ||
                (req.body.password != req.body.confirmpassword)) {
                console.log(req.body);
                res.json(registerError).end();
                return;
        }

        const hashedPassword = await bcrypt.hash(req.body.password, 10);

        console.log("hashedPassword", hashedPassword);


        const data = {
                name: req.body.name,
                phoneNo: req.body.phoneNo,
                dateofBirth: req.body.dateofBirth,
                // email: req.body.email,
                password: hashedPassword,
                address: [],
                defaultAddress: {},
                admin: false,

        }

        console.log("data is  here = ", data);



        const result = await User.findOneAndUpdate({
                email:req.body.email, emailVerify:true},
                {$set:data}
        );

        if (result._id != null) {
                // await Orderlists.insertOne({ userid: result._id })
                await cartsdb.insertOne({ userid: result._id })
        }

        // res.status(201).json(result).end();

        await sendMail(
                `${req?.body?.email}`,                                   // to
                "Welcome to My E-Commerce Project 🎉 Registration successful",                        // subject
                `
                <div style="font-family: Arial, sans-serif; max-width: 520px; margin: auto; border: 1px solid #fde68a; border-radius: 12px; overflow: hidden;">
                        <div style="background: #d97706; color: #ffffff; padding: 20px; text-align: center;">
                                <h2 style="margin: 0;">Welcome to My Store</h2>
                        </div>
                        <div style="padding: 24px; color: #44403c;">
                                <p style="font-size: 16px;">Hello <b>${req?.body?.name}</b>,</p>
                                <p>Your account has been created successfully. You can now log in and start shopping.</p>
                                <p>We're happy to have you with us!</p>
                        </div>
                </div>` // msg
        );



         const payload = {
                email: req.body.email,
                name: result.name,
                id: result._id.toString()
        }

        const token = gernateToken(payload);
        // console.log(token);

        // loginInfo.data = result;
        // res.status(200).cookie("userauth", token, {
        //         httpOnly: true,
        //         sameSite: "none",
        //         secure: true,
        // }).json([loginInfo]).end();



        // console.log("sendMail");
        res.status(201).cookie("userauth", token, {
                httpOnly: true,
                sameSite: "none",
                secure: true,
        }).json(registerInfo).end();
}

const emailOtpSent = async (req, res) => {
        console.log("emailOtpSent =", req.body.email)

        let mailCheck = await User.findOne({ email: req.body.email });
        console.log("mailCheck = ",mailCheck );


        const otphistory = await Otp.findOne({ email: req.body.email });

       let otp = Math.floor(100000 + Math.random() * 900000);
        console.log("otp = ", otp)

        const hashedOtp = await bcrypt.hash(String(otp), 10);




        if (mailCheck !== null ||  mailCheck?.email ===  req.body?.email.trim() || otphistory?.email ===  req.body?.email.trim() ) {
                console.log("Email already exists");
                return res.status(409).json({
                        mailStatus: false,
                        message: "Email already exists"
                });
        } else {

                const mailStatus = await sendMail(
                        `${req?.body?.email}`,                                   // to
                        "Email Verification OTP 🔐 - My E-Commerce Project",                        // subject
                        `<div style="font-family: Arial, sans-serif; max-width: 520px; margin: auto; border: 1px solid #fde68a; border-radius: 12px; overflow: hidden;">

                        <div style="background: #d97706; color: #ffffff; padding: 20px; text-align: center;">
                                <h2 style="margin: 0;">Verify Your Email</h2>
                        </div>

                        <div style="padding: 24px; color: #44403c;">
                                <p style="font-size: 16px;">Hello <b>User</b>,</p>

                                <p>Thank you for registering with My E-Commerce Project!</p>

                                <p>To verify your email address and complete your registration, please use the OTP given below:</p>

                                <div style="text-align: center; margin: 30px 0;">
                                <span style="background: #fef3c7; color: #d97706; padding: 15px 30px; border-radius: 8px; font-size: 28px; font-weight: bold; letter-spacing: 8px;">
                                        ${otp}
                                </span>
                                </div>

                                <p style="text-align: center; font-size: 14px;">
                                This OTP is valid for 10 minutes.
                                </p>

                                <p>Please do not share this OTP with anyone.</p>

                                <p>If you did not request this verification, please ignore this email.</p>

                                <p>Thank you,<br><b>My E-Commerce Team</b></p>
                        </div>
                        </div>`
                )// msg

                console.log(mailStatus);

                const otpdb = await Otp.create({
                        email: req.body.email,
                        otp: hashedOtp
                        });





                return res.status(200).json({ mailStatus })
                //  console.log("Email does not exist");
        }






}

const otpCheck = async (req, res) => {
        try {
                const { email, otp } = req.body;
                const userOtp = await Otp.findOne({
                        email: email.toLowerCase().trim()
                });
                console.log("userOtp = ",userOtp);
                if (!userOtp) {
                        return res.status(400).json({
                                success: false,
                                message: "OTP expired or not found"
                        });
                }


                 const usermail = await User.findOne({
                        email: email.toLowerCase().trim()

                });
                console.log("usermail = ",usermail);
                if (usermail) {
                        return res.status(400).json({
                                success: false,
                                message: "User already verified"
                        });
                }


                // Check attempt limit
                console.log("userOtp = ",userOtp);
                
                // console.log("userOtp.attempts >= userOtp.maxAttempts = ", userOtp.attempts >= userOtp.maxAttempts)
                if (userOtp.attempts >= userOtp.maxAttempts) {
                        await Otp.deleteOne({ _id: userOtp._id });

                        return res.status(429).json({
                                success: false,
                                message: "Maximum OTP attempts exceeded"
                        });
                }
                // Check OTP
                console.log("be", await bcrypt.compare(  otp, userOtp.otp) !== true);
                
                if (await bcrypt.compare(  otp, userOtp.otp) !== true) {

                        userOtp.attempts += 1;
                        await userOtp.save();

                        return res.status(400).json({
                                success: false,
                                message: "Invalid OTP",
                                remainingAttempts:
                                        userOtp.maxAttempts - userOtp.attempts
                        });
                }

                // OTP successfully verified
                // await Otp.findOneAndUpdate({   email: email.toLowerCase().trim() },{ 
                //         $set: {
                //                 attempts : userOtp.attempts + 1 
                //         } 
                //         });

                await User.create({
                         email: email.toLowerCase().trim() ,
                         emailVerify: true,
                })



                return res.status(200).json({
                        success: true,
                        message: "OTP verified successfully"
                });

        } catch (error) {
                return res.status(500).json({
                        success: false,
                        message: error.message
                });
        }
}

const handleAddress = async (req, res) => {

        let Info = {
                "msg": "address save sucessfully",
                "success": true,
                "data": {
                        "Result": "user address save sucessfully"
                }
        }

        let Error = {
                "msg": "address error",
                "success": false,
                "data": null
        }
        // console.log("req.body",req.body);
        let id = req.authData.id

        // console.log("req.body",req.body == null);
        // console.log("req.body.name",req.body.name == null);
        // console.log("req.body.address",req.body.address == null);
        // console.log("req.body.city",req.body.city == null);
        // console.log("req.body.state",req.body.state== null);
        // console.log("req.body.zip",req.body.zip == null);
        // console.log("req.body.mobile",req.body.phoneNo == null);


        if ((req.body == null) ||
                (req.body.name == null) ||
                (req.body.address == null) ||
                (req.body.city == null) ||
                (req.body.state == null) ||
                (req.body.zip == null) ||
                (req.body.phoneNo == null)) {

                console.log(req.body);
                res.json(Error).end();
                return;
        }
        let shipping = req.body;


        console.log("Address", id);

        let a = await User.updateOne({ _id: id }, { $push: { address: shipping } })
        // let a = await User.find({ _id: id })
        //       let result = await cartsdb.updateOne({ userid: id }, { $push: { productid: { cartid , cartQuantity : 1 } } })
        console.log("a", a);


        res.status(201).json(Info).end();
        // res.status(201).json(registerInfo).end();    
}

const handleAddressData = async (req, res) => {
        //     console.log("mAI handleAddressData");
        let id = req.authData.id
        let a = await User.find({ _id: id }, { address: 1, DefaultAddress: 1 })
        //   console.log("temp",a);

        res.json(a).end();
}
const userName = async (req, res) => {
    try {
        const userId = req.authData?.id;

        // Check authentication
        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized: User ID not found"
            });
        }

        // Find user by ID
        const user = await User.findById(
            userId,
            { _id: 0, name: 1 }
        ).lean();

        // Check if user exists
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Success response
        return res.status(200).json({
            success: true,
            message: "Username fetched successfully",
            data: user
        });

    } catch (error) {
        console.error("User Name API Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch username"
        });
    }
};

// const userName = async (req, res) => {
//         let id = req.authData?.id;
//         if (id === undefined || id === null) {
//                 res.status(404).end();
//                 return
//         }

//         let a = await User.find({ _id: id }, { _id: 0, name: 1 })
//         // console.log("userName",a);

//         res.status(200).json(a).end();
//         return;
// }

const userProfile = async (req, res) => {
        let id = await req.authData.id
        if (id == null || id == undefined) return
        console.log(id);

        let a = await User.find({ _id: id }, { password: 0 })

        res.json(a).end();
}

const addressDefault = async (req, res) => {
        let id = await req.authData?.id
        console.log("addressDefault = ", req.body);


        if (id == null || id == undefined) return

        let a = await User.updateOne({ _id: id }, { $set: { defaultAddress: req.body } })

        // let result = await User.updateOne({ userid: id, "cartData.productid": product }, { $set: { "cartData.$.quantity": req.body.quantity } })

        // let result = await User.updateOne({ userid: id }, { $pull: { cartData: { productid } } })


        res.json(a).end();
}

const logout = async (req, res) => {
        // let id = await req.authData?.id
        // if (id == null || id == undefined) return
        res.status(200).cookie("userauth", " ", {
                httpOnly: true,
                sameSite: "none",
                secure: true,
                maxAge: 1,
        }).end();

}




export { login, registration, handleAddress, handleAddressData, userName, userProfile, addressDefault, logout, emailOtpSent, otpCheck }