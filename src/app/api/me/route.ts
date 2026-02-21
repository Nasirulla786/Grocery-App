import { auth } from "@/auth";
import connectDB from "@/lib/db";
import User from "@/models/user.model";
import { NextResponse } from "next/server";
// import {  NextResponse } from "next/server";

export async function GET() {
  try {
    // await connectDB();

    const session = await auth();
    const user = await User.findOne({ email: session?.user?.email }).select(
      "-password",
    );

    if (!user) {
      return NextResponse.json({ message: "User not found" });
    }

    return NextResponse.json({ user }, { status: 200 });
  } catch (error) {
    console.log(error);
  }
}
