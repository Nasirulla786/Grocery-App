"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Order {
  _id: string;
  totalAmount: string;
  paymentMethod: string;
  status: string;
  isPaid: boolean;
  createdAt: string;
  item: {
    name: string;
    image?: string;
    quantity: number;
    price: number;
  }[];
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch("/api/getorder");
        const data = await res.json();

        setOrders(
          Array.isArray(data.orders)
            ? data.orders
            : data.orders
            ? [data.orders]
            : []
        );
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl font-semibold">
        Loading Orders...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 via-emerald-500 to-green-700 p-4 md:p-10">

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-white text-3xl md:text-4xl font-bold mb-10 text-center"
      >
        My Orders
      </motion.h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {orders.map((order, index) => (
          <motion.div
            key={order._id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.03 }}
            className="rounded-3xl p-6 shadow-2xl bg-gradient-to-br from-white/90 to-green-50 backdrop-blur-lg"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-gray-500 font-medium">
                #{order._id.slice(-6)}
              </span>

              <span
                className={`text-xs px-3 py-1 rounded-full font-semibold ${
                  order.isPaid
                    ? "bg-green-200 text-green-800"
                    : "bg-red-200 text-red-700"
                }`}
              >
                {order.isPaid ? "Paid" : "Unpaid"}
              </span>
            </div>

            {/* Items */}
            <div className="space-y-4">
              {order.item.map((product, i) => (
                <div key={i} className="flex items-center gap-4">

                  {/* Product Image */}
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 shadow">
                    <img
                      src={
                        product.image ||
                        "https://via.placeholder.com/150"
                      }
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-gray-800">
                      {product.name}
                    </h3>
                    <p className="text-xs text-gray-500">
                      Qty: {product.quantity}
                    </p>
                  </div>

                  <div className="text-sm font-bold text-green-600">
                    ₹{product.price}
                  </div>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="border-t my-4" />

            {/* Order Info */}
            <div className="space-y-1 text-sm">
              <p>
                <span className="font-semibold">Total:</span> ₹
                {order.totalAmount}
              </p>

              <p>
                <span className="font-semibold">Payment:</span>{" "}
                {order.paymentMethod}
              </p>

              <p>
                <span className="font-semibold">Status:</span>{" "}
                {order.status}
              </p>

              <p className="text-xs text-gray-500">
                {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
