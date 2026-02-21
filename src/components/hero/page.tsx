"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Bike, Globe, ChevronLeft, ChevronRight } from "lucide-react";

import img1 from "../../../public/1.jpg";
import img2 from "../../../public/2.jpg";
import img3 from "../../../public/3.jpg";

const HeroSection = () => {
  const data = [
    {
      id: 0,
      title: "Fresh Grocery",
      desc: "Organic & healthy products delivered to your door",
      img: img1,
      icon: Leaf,
    },
    {
      id: 1,
      title: "Bike Delivery",
      desc: "Fast, safe & eco-friendly delivery system",
      img: img2,
      icon: Bike,
    },
    {
      id: 2,
      title: "Go Global",
      desc: "We deliver groceries everywhere",
      img: img3,
      icon: Globe,
    },
  ];

  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => (prev === data.length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(interval);
  }, [data.length]);

  const nextSlide = () => {
    setCount((prev) => (prev === data.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCount((prev) => (prev === 0 ? data.length - 1 : prev - 1));
  };

  const ActiveIcon = data[count].icon;

  return (
    <div className="w-full h-[600px] relative overflow-hidden rounded-2xl">
      {/* Background Image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={count}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <Image
            src={data[count].img}
            alt="hero image"
            fill
            priority
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Center Icon */}
      <motion.div
        key={data[count].id}
        initial={{ scale: 0, rotate: -90, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
      >
        <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center shadow-lg">
          <ActiveIcon size={56} className="text-green-400" />
        </div>
      </motion.div>

      {/* Text Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-24 text-green-400 text-center px-6 z-10">
        <motion.h1
          key={data[count].title}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold mb-3"
        >
          {data[count].title}
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-lg md:text-xl max-w-2xl"
        >
          {data[count].desc}
        </motion.p>
      </div>

      {/* Left Arrow */}
      <button
        onClick={prevSlide}
        className="absolute left-5 top-1/2 -translate-y-1/2 z-20 p-3 bg-black/50 text-white rounded-full hover:bg-black transition"
      >
        <ChevronLeft size={28} />
      </button>

      {/* Right Arrow */}
      <button
        onClick={nextSlide}
        className="absolute right-5 top-1/2 -translate-y-1/2 z-20 p-3 bg-black/50 text-white rounded-full hover:bg-black transition"
      >
        <ChevronRight size={28} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {data.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => setCount(index)}
            whileHover={{ scale: 1.3 }}
            className={`w-3 h-3 rounded-full ${
              count === index ? "bg-green-400" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSection;
