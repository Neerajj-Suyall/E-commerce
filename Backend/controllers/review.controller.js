import reviewRatingsdb from "../models/review.model.js";
import Orderlists from "../models/orders.model.js";
import sendMail from "../utils/sendMail.js";

const insertReview = (async (req, res) => {
      console.log("insertReview", req.body);
      // console.log(req.body);
      let id = req.authData.id

      const validation = await Orderlists.updateOne({ _id: req.body.orderid, "orderdetail.productid": req.body.productid }, { $set: { "orderdetail.$.review": true } })
      //  const validation = await Orderlists.find({ "orderdetail.productid":req.body.productid} )


      if (validation.modifiedCount == 1) {
            const offers = await reviewRatingsdb.insertOne({ userid: id, ...req.body })
            console.log(offers);

              await sendMail(
                  `${req.body?.email}`,                                   // to
                  "Thank You for Your Valuable Feedback!",                        // subject
                  `<div style="font-family: Arial, sans-serif; max-width: 520px; margin: auto; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden; background: #ffffff;">

        <div style="background: #111827; padding: 25px; text-align: center;">
            <h2 style="color: #ffffff; margin: 0;">
                Thank You for Your Review! ⭐
            </h2>
        </div>

        <div style="padding: 25px; color: #374151;">

            <h3 style="color: #111827;">
                Hello ${username || "Valued Customer"}!
            </h3>

            <p style="font-size: 15px; line-height: 1.7;">
                Thank you for taking the time to share your experience with us.
                We truly appreciate your valuable feedback.
            </p>

            <div style="background: #fffbeb; border: 1px solid #fde68a; padding: 18px; border-radius: 8px; text-align: center; margin: 20px 0;">
                <h3 style="color: #92400e; margin: 0 0 10px;">
                    Your Feedback Matters!
                </h3>

                <p style="margin: 0; color: #78350f; font-size: 14px;">
                    Your rating and review help us improve our products
                    and provide a better shopping experience.
                </p>
            </div>

            <p style="font-size: 15px; line-height: 1.7;">
                We are glad to have you as part of our shopping community.
                We look forward to serving you again!
            </p>

            <p style="margin-top: 25px; font-size: 15px;">
                Best Regards,<br/>
                <strong>My Store Team</strong>
            </p>
        </div>

        <div style="background: #f9fafb; padding: 15px; text-align: center; color: #6b7280; font-size: 12px;">
            Thank you for shopping with us! ❤️
        </div>

    </div>` // msg
                  );

            res.status(200).json(offers).end()
            return
      }
      res.status(500).end()
})

const productReview = (async (req, res) => {
      const userProduct = req.params.id;
      let id = req.authData.id
      console.log("reviewRatingsdb userProduct  = ", userProduct);
      console.log("reviewRatingsdb id  = ", id);

      const feedback = await reviewRatingsdb.find({ userid: id, productid: userProduct })
      console.log("reviewRatingsdb feedback  = ", feedback);
      
      if (feedback.length >= 1) {
            res.status(200).json(feedback).end()
            return
            // }else if (feedback.length == 0) {
            //       res.status(200).json(feedback).end()
            //       return
      }
      res.status(500).end()
})

const editReview = (async (req, res) => {
      console.log("req.body", req.body);
      let id = req.authData.id



      const offers = await reviewRatingsdb.updateOne({ userid: id, orderid: req.body.orderid, productid: req.body.productid }, { $set: { ...req.body } })
      console.log(offers);
      if (offers.modifiedCount == 1) {
            res.status(200).json(offers).end()
            return
      }
      res.status(500).end()
})

const deleteReview = (async (req, res) => {
     console.log("req.body", req.body);
      // console.log(req.body);
      let id = req.authData.id

      const validation = await Orderlists.updateOne({ _id: req.body.orderid, "orderdetail.productid": req.body.productid }, { $set: { "orderdetail.$.review": false } })
      //  const validation = await Orderlists.find({ "orderdetail.productid":req.body.productid} )
      console.log("validation = ",validation);
      


      if (validation.modifiedCount == 1) {
            const offers = await reviewRatingsdb.deleteOne({ userid: id, productid:req.body.productid, orderid:req.body.orderid })
            console.log(offers);

            res.status(200).json(offers).end()
            return
      }
      res.status(500).end()
})





export { insertReview, productReview, editReview, deleteReview }