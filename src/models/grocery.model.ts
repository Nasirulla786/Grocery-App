import mongoose from "mongoose";

export interface Igrocery{
    _id?:mongoose.Types.ObjectId;
    name:string,
    price:string,
    category:string,
    unit:string,
    image:string,
    createdAt?:Date,
    updatedAt?:Date
}


const grocerySchema = new mongoose.Schema<Igrocery>({

    name:{
        type:String,
        required:true
    },

    category:{
        type:String,
        enum:[
            "Fruits & Vegetables",
            "Dairy Products",
            "Bakery",
            "Beverages",
            "Snacks",
            "Meat & Seafood",
            "Grains & Pulses",
            "Spices",
            "Frozen Foods",
            "Household Items"
        ],
        required:true
    },

    unit:{
        type:String,
        required:true
    },
    image:{
        type:String,
        required:true
    },
    price:{
        type:String,
        required:true
    },
},{timestamps:true})


const GroceryModel = mongoose.models.GroceryModel || mongoose.model("GroceryModel" , grocerySchema );

export default GroceryModel;
