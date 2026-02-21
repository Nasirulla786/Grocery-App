import mongoose from "mongoose";

interface Ioder {
  id?: mongoose.Types.ObjectId;
  user: mongoose.Types.ObjectId;

  item: [
    {
      grocery: mongoose.Types.ObjectId;
      name: string;
      price: string;
      unit: string;
      image: string;
      quantity: string;
    },
  ];

  totalAmount: string;

  paymentMethod: "cod" | "online";

  address: {
    fullName: string;
    mobile: string;
    city: string;
    state: string;
    pincode: string;
    fullAddress: string;
    latitude: number;
    longitute: number;
  };

  status: "pending" | "outOfDelivery" | "deliverd";

  isPaid:boolean

  createdAt?: Date;
  updateddAt?: Date;
}

const orderSchema = new mongoose.Schema<Ioder>(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    item: [
      {
        grocery: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "GroceryModel",
          required: true,
        },

        name: {
          type: String,
          required: true,
        },

        price: {
          type: String,
          required: true,
        },

        unit: {
          type: String,
          required: true,
        },

        image: {
          type: String,
          required: true,
        },

        quantity: {
          type: String,
          required: true,
        },
      },
    ],

    totalAmount: {
      type: String,
      required: true,
    },

    paymentMethod: {
      type: String,
      enum: ["cod", "online"],
      default: "cod",
    },

    address: {
      fullName: { type: String, required: true },
      mobile: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      pincode: { type: String, required: true },
      fullAddress: { type: String, required: true },
      latitude: { type: Number, required: true },
      longitute: { type: Number, required: true },
    },

    status: {
      type: String,
      enum: ["pending", "outOfDelivery", "deliverd"],
      default: "pending",
    },

    isPaid:{
        type:Boolean,
        default:false
    }
  },
  { timestamps: true },
);

const OrderModel =
  mongoose.models.OrderModel || mongoose.model("OrderModel", orderSchema);

export default OrderModel;
