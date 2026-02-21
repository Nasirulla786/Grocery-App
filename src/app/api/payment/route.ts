import connectDB from "@/lib/db";
import OrderModel from "@/models/order.model";
import User from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { userId, item, paymentMethod, totalAmount, address } =
      await req.json();
    if (!userId || !item || !paymentMethod || !totalAmount || !address) {
      return NextResponse.json(
        { message: "required all fields" },
        { status: 400 },
      );
    }

    const user = await User.findById(userId);
    if (!user) {
      return NextResponse.json({ message: "user not found" }, { status: 400 });
    }
    const newOrder = await OrderModel.create({
      user: userId,
      item,
      totalAmount,
      paymentMethod,
      address,
    });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      success_url: `${process.env.BASE_URL}/user/order-success`,

      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: {
              name: "Apni Dukan",
            },
            unit_amount: totalAmount * 100,
          },

          quantity: 1,
        },
      ],


      metadata :{orderId:newOrder._id.toString()}
    });


    return NextResponse.json({data:session});
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "interbal server error" },
      { status: 500 },
    );
  }
}
