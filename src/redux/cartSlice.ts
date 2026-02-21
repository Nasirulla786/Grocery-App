import { Igrocery } from "@/models/grocery.model";
import { Iuser } from "@/models/user.model";
import { createSlice } from "@reduxjs/toolkit";
import mongoose from "mongoose";

interface Icart {
  _id?: mongoose.Types.ObjectId;
  name: string;
  price: string;
  category: string;
  unit: string;
  image: string;
  quantity: number;
  createdAt?: Date;
  updatedAt?: Date;

}

interface IcarSlice {
  cartData: Icart[] | null;
  subTotal:number,
  delivery:number,
  Total :number
}

const initialState: IcarSlice = {
  cartData: [],
  //@ts-ignore
  subTotal:0,
  delivery:40,
  Total :40
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addtoCart: (state, action) => {
      state.cartData?.push(action.payload);
    },
    increaseQuantity: (state, action) => {
      const item = state.cartData?.find((i) => i._id == action.payload);
      if (item) {
        item.quantity = item.quantity + 1;
      }
    },

    decreaseQuantity: (state, action) => {
      const item = state.cartData?.find((i) => i._id == action.payload);
      if (item?.quantity && item?.quantity > 1) {
        item.quantity = item.quantity - 1;
      } else {
        // @ts-ignore
        state.cartData = state.cartData?.filter(
          (i) => i._id !== action.payload,
        );
      }
    },


    removeCart:(state , action)=>{
        //@ts-ignore
        state.cartData=state.cartData?.filter((id)=>id._id!=action.payload);
    }
    ,

    calculate: (state) => {
      let sub = 0;

      state.cartData?.forEach((item) => {
        sub += Number(item.price) * item.quantity;
      });

      state.subTotal = sub;
      state.delivery = sub > 0 ? 40 : 0;
      state.Total = state.subTotal + state.delivery;
    },
  },
});

export const { calculate, addtoCart, increaseQuantity, decreaseQuantity , removeCart } =
  cartSlice.actions;

export default cartSlice.reducer;
