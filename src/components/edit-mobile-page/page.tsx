"use client";

import React, { useState } from "react";
import { Bike, User, UserCircle2, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useSession } from "next-auth/react";

type RoleType = {
  id: string;
  label: string;
  icon: React.ElementType;
};

const roles: RoleType[] = [
  {
    id: "admin",
    label: "Admin",
    icon: UserCircle2,
  },
  {
    id: "user",
    label: "User",
    icon: User,
  },
  {
    id: "delivery-boy",
    label: "Delivery Boy",
    icon: Bike,
  },
];

const EditMobileRole = () => {
  const router = useRouter();

  const [selectedRole, setSelectedRole] = useState<string>("");
  const [mobile, setMobile] = useState<string>("");

  const isReady = selectedRole && mobile.length === 10;
  const {update} = useSession();

  const handleSubmit = async () => {
    try {
       await axios.post("/api/EditMobileRoleAPI", {
        role: selectedRole,
        mobile,
      });

      await update({role:selectedRole});



      // yaha API call / DB save karega

      router.push("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-full h-screen flex flex-col items-center justify-center gap-8">
      {/* ================= ROLE SELECTION ================= */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col sm:flex-row gap-10"
      >
        {roles.map((role) => {
          const Icon = role.icon;
          const isSelected = selectedRole === role.id;

          return (
            <motion.div
              key={role.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedRole(role.id)}
              className={`
                w-[280px] h-[280px] rounded-2xl cursor-pointer
                flex flex-col items-center justify-center gap-4
                transition-all duration-300
                ${isSelected ? "border-8 border-green-500" : "border-2 border-black"}
              `}
            >
              <Icon
                className={`w-16 h-16 ${
                  isSelected ? "text-green-600" : "text-black"
                }`}
              />

              <h2 className="text-lg font-semibold">{role.label}</h2>
            </motion.div>
          );
        })}
      </motion.div>

      {/* ================= MOBILE INPUT ================= */}
      <AnimatePresence>
        {selectedRole && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-2"
          >
            <label className="font-semibold">Mobile Number</label>
            <input
              type="tel"
              maxLength={10}
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
              placeholder="Enter 10 digit number"
              className="w-[300px] h-[40px] border-2 rounded px-3 outline-none"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= BUTTON ================= */}
      <AnimatePresence>
        {isReady && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.4 }}
          >
            <button
              onClick={handleSubmit}
              className="w-[170px] h-[42px] rounded-2xl bg-green-500
                         flex items-center justify-center gap-2
                         text-white font-bold"
            >
              Go Home <ArrowRight />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EditMobileRole;
