import React from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Bike, ShoppingBasket } from "lucide-react";


type proType={
  nextStep :(s:number)=>void
}

const WelcomePage = ({nextStep}:proType) => {
  return (
    <div className="w-screen h-screen flex items-center justify-center flex-col  gap-3">
      <motion.h1
        initial={{
          opacity: 0,
          y: -20,
          scale: 0.9,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
          delay: 0.3,
        }}
        className="text-5xl font-extrabold text-green-700 flex items-center justify-center gap-2"
      >
        <ShoppingBasket className="w-10 h-10" /> ApniDukaan
      </motion.h1>

      <motion.div
        initial={{
          opacity: 0,
          y: -20,
          scale: 0.9,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
          delay: 0.3,
        }}
        className=" max-w-[500px] text-center  flex items-center justify-center h-fit"
      >
        <motion.p
          initial={{
            opacity: 0,
            y: -20,
            scale: 0.9,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            delay: 0.3,
          }}
          className="text-[20px]"
        >
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti
          necessitatibus distinctio quae, voluptate voluptatum sint.
        </motion.p>
      </motion.div>


      <motion.div
      initial={{
        opacity:0,
        y:-10,
      }}

      animate={{
        opacity:1,
        y:0
      }}

      transition={{
        duration:0.6,
        delay:0.3
      }}

      className="flex items-center justify-center  flex-col gap-10"

      >
       <div className="flex  gap-10">
       <ShoppingBasket className="w-20 h-20 text-green-600" />
       <Bike className="w-20 h-20 text-orange-500" />
       </div>



        <motion.button    initial={{
        opacity:0,
        y:-10,
      }}

      animate={{
        opacity:1,
        y:0
      }}

      transition={{
        duration:0.6,
        delay:0.3
      }}

      className="flex items-center justify-center w-[120px] h-[49px] rounded-2xl bg-green-500 text-white cursor-pointer"

      onClick={()=>{
        nextStep(2);
      }}


      >Next <ArrowRight /></motion.button>
      </motion.div>



    </div>
  );
};

export default WelcomePage;
