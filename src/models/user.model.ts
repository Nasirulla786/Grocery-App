import mongoose from "mongoose";

export interface Iuser {
  _id?: mongoose.Types.ObjectId;
  name: string;
  email: string;
  password: string;
  image?: string;
  role?: "user" | "admin" | "delivery_boy";
  mobile?: string;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new mongoose.Schema<Iuser>(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      unique: true,
      required: true,
    },

    password: {
      type: String,
      required: false,
    },
    role: {
      type: String,
      enum: ["user", "admin", "delivery_boy"],
      // required: true,
      default:"user"
    },
    mobile: {
      type: String,
      // required: true,
    },
    image: {
      type: String,
    },
  },
  { timestamps: true }
);


const User = mongoose.models.User || mongoose.model("User" , userSchema);
export default User;
