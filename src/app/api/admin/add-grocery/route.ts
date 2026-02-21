import { auth } from "@/auth";
import uploadOnCloudinary from "@/lib/cloudinary";
import connectDB from "@/lib/db";
import GroceryModel from "@/models/grocery.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest){
    try {
        await connectDB();
        const session = await auth();
        if(session?.user?.role!=="admin"){
            return NextResponse.json({message:"U are not admin"})
        }

        const formdata = await req.formData();
        const name = formdata.get("name") as string
        const price = formdata.get("price") as string
        const category = formdata.get("category") as string
        const unit = formdata.get("unit") as string
        const file = formdata.get("image") as Blob | null

        let imageURL;
        if(file){
            imageURL = await uploadOnCloudinary(file);
        }


        console.log(name , price , category , unit , file)

        const item = await GroceryModel.create({
            name , price , category , unit , image:imageURL
        })


        return NextResponse.json( {data:item} , {status:200});

    } catch (error) {
        console.log("add grocery error")
        return NextResponse.json(
            { message: "Failed to add grocery" },
            { status: 500 }
          )

    }
}
