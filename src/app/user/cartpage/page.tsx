"use client";

import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import {
  decreaseQuantity,
  increaseQuantity,
  removeCart,
  calculate,
} from "@/redux/cartSlice";
import { Minus, Plus, ShoppingCart, Trash } from "lucide-react";
import { useRouter } from "next/navigation";

const CartPage = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const { cartData, subTotal, delivery, Total } = useSelector(
    (state: RootState) => state.cart
  );

  // ✅ Redux Calculation Trigger
  useEffect(() => {
    dispatch(calculate());
  }, [cartData, dispatch]);

  return (
    <div className="min-h-screen bg-linear-to-br from-green-50 via-emerald-50 to-white p-6 md:p-10">
      <h1 className="text-3xl font-bold mb-8 text-green-800">
        🛒 Your Cart
      </h1>

      {/* ✅ Empty Cart */}
      {cartData?.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-20 text-green-400">
          <ShoppingCart size={60} />
          <p className="mt-4 text-lg font-medium text-green-600">
            Your cart is empty
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          {/* 🛍 Cart Items */}
          <div className="md:col-span-2 space-y-5">
            {cartData?.map((item) => (
              <div
                key={item._id?.toString()}
                className="bg-white rounded-2xl shadow-md border border-green-100 p-4 flex items-center justify-between hover:shadow-lg hover:border-green-200 transition"
              >
                {/* Left */}
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-contain bg-green-50 rounded-xl p-2"
                  />

                  <div>
                    <h3 className="font-semibold text-green-900">
                      {item.name}
                    </h3>
                    <p className="text-sm text-green-600">
                      ₹{item.price}
                    </p>
                  </div>
                </div>

                {/* Right */}
                <div className="flex items-center gap-6">
                  {/* Quantity */}
                  <div className="flex items-center bg-green-50 rounded-full px-3 py-1">
                    <button
                      onClick={() =>
                        dispatch(
                          decreaseQuantity(
                            item._id?.toString()
                          )
                        )
                      }
                      className="w-8 h-8 flex items-center justify-center
                      rounded-full bg-white shadow hover:bg-red-50 transition"
                    >
                      <Minus size={16} className="text-red-500" />
                    </button>

                    <span className="mx-3 font-semibold text-green-800">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        dispatch(
                          increaseQuantity(
                            item._id?.toString()
                          )
                        )
                      }
                      className="w-8 h-8 flex items-center justify-center
                      rounded-full bg-white shadow hover:bg-green-50 transition"
                    >
                      <Plus size={16} className="text-green-600" />
                    </button>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() =>
                      dispatch(
                        removeCart(
                          item._id?.toString()
                        )
                      )
                    }
                    className="text-green-600 hover:text-red-500 transition"
                  >
                    <Trash size={18} />
                  </button>

                  {/* Item Total */}
                  <div className="font-bold text-green-800">
                    ₹{Number(item.price) * item.quantity}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 💳 Summary */}
          <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6 h-fit">
            <h2 className="text-xl font-bold mb-4 text-green-800">
              Order Summary
            </h2>

            <div className="flex justify-between mb-2 text-green-700">
              <span>Subtotal</span>
              <span>₹{subTotal}</span>
            </div>

            <div className="flex justify-between mb-4 text-green-700">
              <span>Delivery</span>
              <span>₹{delivery}</span>
            </div>

            <hr className="my-3 border-green-100" />

            <div className="flex justify-between text-lg font-bold text-green-900">
              <span>Total</span>
              <span>₹{Total}</span>
            </div>

            <button
              className="mt-6 w-full bg-linear-to-r from-green-600 to-emerald-600
              hover:from-green-700 hover:to-emerald-700
              text-white py-3 rounded-xl font-semibold shadow-md transition"
              onClick={() => router.push("/user/checkout")}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
