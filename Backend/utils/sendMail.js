import nodemailer from "nodemailer";
import "dotenv/config";

let transporter = null;

// Transporter sirf ek baar banta hai, jab pehli baar mail bheji jaati hai
const getTransporter = () => {
        if (!transporter) {
                transporter = nodemailer.createTransport({
                        host: process.env.MAIL_HOST,
                        port: Number(process.env.MAIL_PORT),
                        secure: process.env.MAIL_SECURE === "true",
                        auth: {
                                user: process.env.MAIL_USER,
                                pass: process.env.MAIL_PASS,
                        },
                });
        }
        return transporter;
};


// /**
//  * Reusable mail function
//  * @param {string} to       - jisko mail bhejni hai (email address)
//  * @param {string} subject  - mail ka subject
//  * @param {string} msg      - mail ka message (plain text ya HTML dono chalega)
//  */


const sendMail = async (to, subject, msg) => {
        try {
                // Agar msg mein HTML tags hain to HTML ki tarah bhejo, warna plain text
                const isHtml = /<\/?[a-z][\s\S]*>/i.test(msg);

                const info = await getTransporter().sendMail({
                        from: `"My E-Commerce" <${process.env.MAIL_USER}>`,
                        to: to,
                        subject: subject,
                        ...(isHtml ? { html: msg } : { text: msg }),
                });

                // console.log("Mail sent:", info.messageId);
                return { success: true, messageId: info.messageId };

        } catch (error) {
                // console.error("full ERROR:", error);
                console.error("MAIL ERROR:", error.message);
                return { success: false, message: error.message };
        }
};

export default sendMail;