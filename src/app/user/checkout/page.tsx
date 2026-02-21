"use client";

import { ArrowLeft, MapPin, CreditCard, Truck } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import "leaflet/dist/leaflet.css";
import L, { LatLngExpression } from "leaflet";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import axios from "axios";
import { useRouter } from "next/navigation";

// ✅ Dynamic Imports
const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
);

const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
);

const Marker = dynamic(
  () => import("react-leaflet").then((mod) => mod.Marker),
  { ssr: false }
);

const Popup = dynamic(
  () => import("react-leaflet").then((mod) => mod.Popup),
  { ssr: false }
);

function ChangeMapView({ center }: { center: LatLngExpression }) {
  const useMap: any = require("react-leaflet").useMap;
  const map = useMap();

  useEffect(() => {
    map.flyTo(center, 15, { duration: 0.8 });
  }, [center, map]);

  return null;
}

export default function CheckoutPage() {
  const [position, setPosition] = useState<[number, number] | null>(null);

  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [pincode, setPincode] = useState("");
  const [fullAddress, setFullAddress] = useState("");

  const [paymentMethod, setPaymentMethod] =
    useState<"cod" | "online">("cod");

  const { subTotal, delivery, Total, cartData } = useSelector(
    (state: RootState) => state.cart
  );

  const { userData } = useSelector((state: RootState) => state.user);
  // console.log("this is uder",userData);


  const router = useRouter();

  // ✅ Fix Leaflet marker issue
  useEffect(() => {
    delete (L.Icon.Default.prototype as any)._getIconUrl;

    L.Icon.Default.mergeOptions({
      iconRetinaUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
      iconUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
      shadowUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    });
  }, []);

  // ✅ Get current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setPosition([pos.coords.latitude, pos.coords.longitude]);
      });
    }
  }, []);







  const handlePlaceOrder = async () => {
    try {
      const orderData = {
        userId: userData?.user?._id,

        item: cartData?.map((item: any) => ({
          grocery: item._id,
          name: item.name,
          price: item.price,
          unit: item.unit,
          image: item.image,
          quantity: item.quantity,
        })),

        totalAmount: String(Total),

        paymentMethod,

        address: {
          fullName: fullName.trim(),
          mobile: mobile.trim(),
          city: city.trim(),
          state: stateName.trim(),
          pincode: pincode.trim(),
          fullAddress: fullAddress.trim(),
          latitude: position?.[0] ?? 0,
          longitute: position?.[1] ?? 0,
        },

        status: "pending",
      };

      console.log(orderData);

      const res = await axios.post("/api/placeorder", orderData);

      console.log(res.data);

      if (res) {
        router.push("/user/order-success");
      }
    } catch (error) {
      console.log(error);
    }
  };


  const handleOnline = async () => {
    try {

      const orderData = {
        userId: userData?.user?._id,

        item: cartData?.map((item: any) => ({
          grocery: item._id,
          name: item.name,
          price: item.price,
          unit: item.unit,
          image: item.image,
          quantity: item.quantity,
        })),

        totalAmount: String(Total),

        paymentMethod,

        address: {
          fullName: fullName.trim(),
          mobile: mobile.trim(),
          city: city.trim(),
          state: stateName.trim(),
          pincode: pincode.trim(),
          fullAddress: fullAddress.trim(),
          latitude: position?.[0] ?? 0,
          longitute: position?.[1] ?? 0,
        },

        status: "pending",
      };
      const res = await axios.post("/api/payment", orderData)
      console.log(res);

      window.location.href = res.data.data.url

    } catch (error) {

    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-lime-50 via-yellow-50 to-white px-4 md:px-10 py-6">
      <div className="max-w-7xl mx-auto mb-6">
        <Link
          href="/user/cartpage"
          className="inline-flex items-center gap-2 text-sm font-medium text-lime-700 hover:text-lime-900 transition"
        >
          <ArrowLeft size={18} /> Back to Cart
        </Link>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-2 bg-white rounded-3xl shadow-lg border border-lime-100 p-6 space-y-6"
        >
          <h2 className="text-xl font-semibold flex items-center gap-2 text-lime-700">
            <MapPin size={20} /> Delivery Address
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Full Name"
              className="input-style"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Phone Number"
              className="input-style"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />

            <input
              type="text"
              placeholder="Address / Location"
              className="input-style md:col-span-2"
              value={fullAddress}
              onChange={(e) => setFullAddress(e.target.value)}
            />

            <input
              type="text"
              placeholder="City"
              className="input-style"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />

            <input
              type="text"
              placeholder="State"
              className="input-style"
              value={stateName}
              onChange={(e) => setStateName(e.target.value)}
            />

            <input
              type="text"
              placeholder="PIN Code"
              className="input-style"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
            />
          </div>

          <div className="w-full h-64 rounded-2xl overflow-hidden">
            {position && (
              <MapContainer
                center={position}
                zoom={15}
                scrollWheelZoom={true}
                className="w-full h-full"
              >
                <TileLayer
                  attribution="&copy; OpenStreetMap contributors"
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <ChangeMapView center={position} />

                <Marker
                  position={position}
                  draggable={true}
                  eventHandlers={{
                    dragend: (e) => {
                      const marker = e.target;
                      const latlng = marker.getLatLng();
                      setPosition([latlng.lat, latlng.lng]);
                    },
                  }}
                >
                  <Popup>Selected Location</Popup>
                </Marker>
              </MapContainer>
            )}
          </div>
        </motion.div>

        {/* RIGHT SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl shadow-lg border border-lime-100 p-6 space-y-6"
        >
          <h2 className="text-xl font-semibold flex items-center gap-2 text-lime-700">
            <CreditCard size={20} /> Payment Method
          </h2>

          <div className="space-y-3">
            <button
              className="payment-btn"
              onClick={() => setPaymentMethod("online")}
            >
              <CreditCard size={18} /> Pay Online (Stripe)
            </button>

            <button
              className="payment-btn"
              onClick={() => setPaymentMethod("cod")}
            >
              <Truck size={18} /> Cash on Delivery
            </button>
          </div>

          <div className="border-t border-lime-100 pt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹ {subTotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span>₹ {delivery}</span>
            </div>
            <div className="flex justify-between font-semibold text-base text-lime-800">
              <span>Total</span>
              <span>₹ {Total}</span>
            </div>
          </div>

          <button
            onClick={() => {
              if (paymentMethod == "cod") {
                handlePlaceOrder();
              }

              else {
                handleOnline();
              }
            }}
            className="w-full mt-4 bg-gradient-to-r from-lime-500 to-yellow-400 text-white py-3 rounded-2xl font-semibold shadow-md hover:scale-[1.02] hover:shadow-lg transition"
          >
            Place Order
          </button>
        </motion.div>
      </div>

      <style jsx>{`
        .input-style {
          width: 100%;
          padding: 12px 14px;
          border-radius: 14px;
          border: 1px solid #d9f99d;
          font-size: 14px;
          outline: none;
          transition: 0.2s ease;
          background: #f7fee7;
        }
        .input-style:focus {
          border-color: #84cc16;
          box-shadow: 0 0 0 2px rgba(132, 204, 22, 0.2);
          background: white;
        }
        .payment-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px;
          border-radius: 14px;
          border: 1px solid #d9f99d;
          font-size: 14px;
          transition: 0.2s ease;
          background: #f7fee7;
        }
        .payment-btn:hover {
          border-color: #84cc16;
          background: #ecfccb;
        }
      `}</style>
    </div>
  );
}
