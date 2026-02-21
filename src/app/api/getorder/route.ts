import { auth } from "@/auth";
import connectDB from "@/lib/db";
import OrderModel from "@/models/order.model";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDB();
    const session = await auth();
    const orders = await OrderModel.findOne({user:session?.user?.id}).populate(
      "user",
    );

    if (!orders) {
      return NextResponse.json(
        { message: "orders not found" },
        { status: 400 },
      );
    }

    console.log(orders);

    return NextResponse.json({ orders }, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: "internal server errror" });
  }
}
