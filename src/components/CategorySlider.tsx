"use client";
import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Apple,
  Milk,
  Croissant,
  Coffee,
  Candy,
  Fish,
  Wheat,
  Flame,
  Snowflake,
  Home,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const CategorySlider = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const categories = [
    { id: 1, name: "Fruits", icon: <Apple size={28} />, gradient: "from-red-400 to-pink-500" },
    { id: 2, name: "Dairy", icon: <Milk size={28} />, gradient: "from-blue-400 to-indigo-500" },
    { id: 3, name: "Bakery", icon: <Croissant size={28} />, gradient: "from-yellow-400 to-orange-500" },
    { id: 4, name: "Beverages", icon: <Coffee size={28} />, gradient: "from-purple-400 to-violet-500" },
    { id: 5, name: "Snacks", icon: <Candy size={28} />, gradient: "from-pink-400 to-rose-500" },
    { id: 6, name: "Meat", icon: <Fish size={28} />, gradient: "from-green-400 to-emerald-500" },
    { id: 7, name: "Grains", icon: <Wheat size={28} />, gradient: "from-orange-400 to-amber-500" },
    { id: 8, name: "Spices", icon: <Flame size={28} />, gradient: "from-amber-400 to-red-500" },
    { id: 9, name: "Frozen", icon: <Snowflake size={28} />, gradient: "from-cyan-400 to-blue-500" },
    { id: 10, name: "Household", icon: <Home size={28} />, gradient: "from-gray-400 to-slate-500" },
  ];

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 280;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // Auto Scroll
  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current) {
        const container = scrollRef.current;

        if (
          container.scrollLeft + container.clientWidth >=
          container.scrollWidth - 10
        ) {
          container.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          container.scrollBy({ left: 280, behavior: "smooth" });
        }
      }
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full py-12 bg-gradient-to-r from-green-50 to-emerald-50">

   <div className="flex items-center justify-center">

       {/* Heading */}
       <div className="px-6 md:px-16 mb-8  ">
        <h2 className="text-2xl md:text-3xl font-bold text-green-600 font-extrabold">
          🛒 Shop by Categories
        </h2>
        <p className="text-gray-500 mt-1 text-center">
          Find your daily needs easily
        </p>
      </div>
   </div>

      {/* Left Button */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-2 top-55 -translate-y-1/2 z-10 bg-white/80 backdrop-blur-md shadow-lg p-3 rounded-full hover:scale-110 transition"
      >
        <ChevronLeft />
      </button>

      {/* Slider */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scroll-smooth scrollbar-hide px-14 md:px-20"
      >
        {categories.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="min-w-[170px] md:min-w-[200px] flex flex-col items-center justify-center p-8 rounded-3xl cursor-pointer shadow-lg bg-white hover:shadow-2xl transition-all duration-300"
          >
            {/* Icon Circle */}
            <div
              className={`w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-r ${item.gradient} text-white shadow-md`}
            >
              {item.icon}
            </div>

            {/* Category Name */}
            <p className="mt-4 text-base md:text-lg font-semibold text-gray-700 text-center">
              {item.name}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Right Button */}
      <button
        onClick={() => scroll("right")}
        className="absolute right-2 top-55 -translate-y-1/2 z-10 bg-white/80 backdrop-blur-md shadow-lg p-3 rounded-full hover:scale-110 transition"
      >
        <ChevronRight />
      </button>
    </div>
  );
};

export default CategorySlider;
