'use client'
import React, { useState } from "react";
import { motion } from "motion/react";
import { Mail, Lock, User, ArrowRight, ShoppingBasket, Leaf, ArrowBigDown, ArrowBigLeft, ArrowBigRight, ArrowLeft } from "lucide-react";
import axios from "axios";
import { useRouter } from "next/navigation";
import {  useSession } from "next-auth/react";
import { signIn } from "next-auth/react";
// import { useRouter } from "next/router";

// type proType ={
//   prevStep : (s:number)=>void
// }

const LoginPage = () => {
  const [email, setEmail] = useState("")
  const [pass, setPass] = useState("")

  const router = useRouter();


  const session = useSession();
  console.log("this is session",session);
  const handleSubmit = async()=>{
    try {


        await signIn("credentials" ,{email , password:pass})


    } catch (error) {
      console.log("error register",error);

    }
  }
  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center gap-10">


      {/* <button className="flex items-center justify-center gap-2 text-green-600 cusror-pointer " onClick={()=>{
        prevStep(1)
      }}>
        <ArrowLeft/>
        <h1>Back</h1>
      </button> */}

      {/* Logo */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl font-extrabold text-green-700 flex items-center gap-2"
      >
        <ShoppingBasket className="w-10 h-10" />
        Login Account
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-gray-500 text-lg flex items-center justify-center"
      >
        Join ApniDukan Today<Leaf className="text-green-600" />
      </motion.p>

      {/* Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="w-full max-w-md flex flex-col gap-8"
      >

        {/* Name
        <div className="flex items-center border-b-2 focus-within:border-green-500 transition">
          <User className="text-gray-400 mr-3" />
          <input
            type="text"
            placeholder="Full Name"
            className="w-full py-2 outline-none text-lg"
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />
        </div> */}

        {/* Email */}
        <div className="flex items-center border-b-2 focus-within:border-green-500 transition">
          <Mail className="text-gray-400 mr-3" />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full py-2 outline-none text-lg"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />
        </div>

        {/* Password */}
        <div className="flex items-center border-b-2 focus-within:border-green-500 transition">
          <Lock className="text-gray-400 mr-3" />
          <input
            type="password"
            placeholder="Password"
            className="w-full py-2 outline-none text-lg"
            value={pass}
            onChange={(e)=>setPass(e.target.value)}
          />
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4">
          <div className="flex-1 h-[1px] bg-gray-300"></div>
          <span className="text-gray-400 text-sm">OR</span>
          <div className="flex-1 h-[1px] bg-gray-300"></div>
        </div>

        {/* Google Button */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center justify-center gap-3
                     border-2 border-gray-300 py-3 rounded-2xl
                     text-gray-700 font-medium hover:bg-gray-100 transition"

                     onClick={()=>{
                        signIn("google" , {callbackUrl :"/"});
                     }}
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            className="w-5 h-5"
            alt="google"
          />
          Continue with Google
        </motion.button>

        {/* Register Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-2 flex items-center justify-center gap-2
                     bg-green-500 text-white py-3 rounded-2xl
                     text-lg font-semibold"

                     onClick={handleSubmit}
        >
          Login <ArrowRight />
        </motion.button>
        <motion.p
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="flex items-center justify-center gap-2
             text-gray-600 cursor-pointer
             hover:text-green-600 transition"
>
  Already have an account?
  <ArrowBigRight className="w-4 h-4" />
  <span className="font-semibold underline" onClick={()=>{
    router.push("/register")
  }}>
    Sign In
  </span>
</motion.p>



      </motion.div>
    </div>
  );
};

export default LoginPage;
