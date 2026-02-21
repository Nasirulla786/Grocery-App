import connectDB from "@/lib/db";
import OrderModel from "@/models/order.model";
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: NextRequest) {
  try {
    const sig = req.headers.get("stripe-signature");
    const rawBody = await req.text();
    let event;
    try {
      event = stripe.webhooks.constructEvent(
        rawBody,
        sig!,
        process.env.WEBHOOK_SECRET!,
      );
    } catch (error) {
      console.log(error);
    }

    if (event?.type == "checkout.session.completed") {
      const session = event.data.object;
      await connectDB();
      await OrderModel.findByIdAndUpdate(session?.metadata?.orderId, {
        isPaid: true,
      });

      return NextResponse.json({ message: "paid successfully" });
    }


    return NextResponse.json({message:"something went wrong"});
  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: "internal server errror" });
  }
}
