import express from "express";
import crypto from "crypto";
import razorpay from "../configs/razorpay.js";
import Booking from "../models/Booking.js";

const router = express.Router();

// CREATE ORDER
router.post("/create-order", async (req,res)=>{
  try{
    const { bookingId, amount } = req.body;

    const order = await razorpay.orders.create({
      amount: amount * 100,
      currency: "INR",
      receipt: bookingId
    });

    await Booking.findByIdAndUpdate(bookingId,{
      razorpayOrderId:order.id,
      paymentStatus:"PENDING"
    });

    res.json({
      success:true,
      order,
      key:process.env.RAZORPAY_KEY_ID
    });
  }
  catch(err){
    console.log(err);
    res.json({success:false});
  }
})


// VERIFY PAYMENT
router.post("/verify", async (req,res)=>{

    const { razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            bookingId } = req.body

    const sign = crypto
        .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
        .update(razorpay_order_id+"|"+razorpay_payment_id)
        .digest("hex")

    if(sign !== razorpay_signature){
        return res.json({success:false})
    }

    // ✅ Payment Success
    await Booking.findByIdAndUpdate(bookingId,{
        razorpayPaymentId:razorpay_payment_id,
        paymentStatus:"PAID",
        status:"confirmed"
    })

    res.json({success:true})

})

export default router;
