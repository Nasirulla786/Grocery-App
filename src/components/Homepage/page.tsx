import React from 'react'
import HeroSection from '../hero/page'
import CategorySlider from '../CategorySlider'
import connectDB from '@/lib/db'
import GroceryModel, { Igrocery } from '@/models/grocery.model'
import GroceryItemCard from '../GroceryItemCard'
import { ShoppingBasket } from 'lucide-react'
import mongoose from 'mongoose'

const Homepage =  async() => {

  await  connectDB();

  const grocery = await GroceryModel.find({});

  if(!grocery){
    return(
      <div className='flex items-center justify-center'>
        No products
      </div>
    )
  }

  const plainGrocery = JSON.parse(JSON.stringify(grocery));


interface Igroc{
    _id?:mongoose.Types.ObjectId;
    name:string,
    price:string,
    category:string,
    unit:string,
    image:string,
    createdAt?:Date,
    updatedAt?:Date,
    quantity:number
}





  return (
    <div className='px-2 rounded-3xl'>
        <HeroSection />
        <CategorySlider />

        <h1 className='flex items-center justify-center gap-2 text-3xl m-5 font-extrabold text-green-500'>Amazing Items <ShoppingBasket /></h1>

        <div className="w-full p-5 flex flex-wrap justify-center sm:justify-start gap-6">


          {
            plainGrocery.map((item:Igroc , idx:number)=>{
              return(
                <div key={idx}>
                  <GroceryItemCard item={item} />


                </div>

              )
            })
          }

        </div>



    </div>
  )
}

export default Homepage
