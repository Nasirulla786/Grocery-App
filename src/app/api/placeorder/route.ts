import connectDB from "@/lib/db";
import OrderModel from "@/models/order.model";
import User from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {

    await connectDB();
    const {userId , item , paymentMethod , totalAmount  , address} =await req.json();
    if(!userId || !item || !paymentMethod || !totalAmount ||!address){
        return NextResponse.json(
            { message: "required all fields" },
            { status: 400 },
          );
    }


    const user = await User.findById(userId);
    if(!user){
        return NextResponse.json(
            { message: "user not found" },
            { status: 400 },
          );
    }
    const newOrder = await OrderModel.create({
        user:userId , item , totalAmount ,paymentMethod , address
    })

    return NextResponse.json(
        { order:newOrder },
        { status: 200 },
      );



  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "interbal server error" },
      { status: 500 },
    );
  }
}
