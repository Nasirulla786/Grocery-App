"use client";

import React from "react";
import { motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  addtoCart,
  decreaseQuantity,
  increaseQuantity,
} from "@/redux/cartSlice";
import { RootState } from "@/redux/store";
import mongoose from "mongoose";

interface Igroc {
  _id?: mongoose.Types.ObjectId;
  name: string;
  price: string;
  category: string;
  unit: string;
  image: string;
  createdAt?: Date;
  updatedAt?: Date;
  quantity: number;
}

const GroceryItemCard = ({ item }: { item: Igroc }) => {
  const dispatch = useDispatch();
  const { cartData } = useSelector((state: RootState) => state.cart);

  // 🔥 Fix ObjectId comparison issue
  const cartItem = cartData?.find(
    (i) => i._id?.toString() === item._id?.toString()
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      viewport={{ once: true }}
      className="group relative w-[240px] md:w-[270px]
      bg-white/80 backdrop-blur-xl rounded-3xl
      shadow-lg hover:shadow-2xl hover:scale-[1.02]
      transition-all duration-300
      border border-gray-100 hover:border-green-200
      overflow-hidden"
    >
      {/* Soft Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-emerald-50 opacity-60"></div>

      <div className="relative p-4">
        {/* Category Badge */}
        <span className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
          {item.category}
        </span>

        {/* Product Image */}
        <div className="mt-4 h-[200px] flex items-center justify-center">
          <motion.img
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.3 }}
            src={item.image}
            alt={item.name}
            className="h-full object-contain drop-shadow-xl"
          />
        </div>

        {/* Product Info */}
        <div className="mt-4 space-y-1">
          <h3 className="text-base font-bold text-gray-800 line-clamp-2">
            {item.name}
          </h3>

          <p className="text-sm text-gray-400">{item.unit}</p>

          {/* Price + Action */}
          <div className="flex items-center justify-between mt-3">
            <span className="text-xl font-extrabold text-gray-900">
              ₹{item.price}
            </span>

            {!cartItem ? (
              <motion.button
                whileTap={{ scale: 0.92 }}
                onClick={() =>
                  dispatch(addtoCart({ ...item, quantity: 1 }))
                }
                className="flex items-center gap-1
                bg-gradient-to-r from-green-600 to-emerald-600
                hover:from-green-700 hover:to-emerald-700
                text-white text-sm px-4 py-2
                rounded-full font-semibold shadow-md
                transition-all"
              >
                <Plus size={16} />
                Add
              </motion.button>
            ) : (
              <div className="flex items-center bg-gray-100
              rounded-full px-3 py-1 shadow-inner">
                <button
                  onClick={() =>
                    dispatch(decreaseQuantity(item._id?.toString()))
                  }
                  className="w-7 h-7 flex items-center justify-center
                  rounded-full bg-white shadow
                  hover:bg-red-50 transition"
                >
                  <Minus size={16} className="text-red-500" />
                </button>

                <span className="mx-3 font-semibold text-gray-800">
                  {cartItem.quantity}
                </span>

                <button
                  onClick={() =>
                    dispatch(increaseQuantity(item._id?.toString()))
                  }
                  className="w-7 h-7 flex items-center justify-center
                  rounded-full bg-white shadow
                  hover:bg-green-50 transition"
                >
                  <Plus size={16} className="text-green-600" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default GroceryItemCard;
