import React from 'react'
import image1 from "../assets/image1.avif"
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { AddItem } from '../redux/cartSlice';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';


function Card({name, image, id, price, type}) {
  let dispatch = useDispatch()
  return (
    <div className='w-[300px] h-[400px] bg-white p-3 rounded-lg flex flex-col gap-3 shadow-lg hover:border-2 border-green-300 cursor-pointer '>
        <div className='w-[100%] h-[60%] overflow-hidden rounded-lg'>
        <img src={image} alt={name} className='object-cover'/>
        </div>

        <div className='text-2xl font-semibold'> 
           {name}
        </div>

        <div className='w-full flex justify-between items-center '>
            <div className='text-lg font-bold text-green-500 '>Rs {price}/-</div>
            <div className='flex items-center justify-center text-green-500 text-lg font-semibold gap-2'>{type==="veg"?<LuLeafyGreen />:<GiChickenOven />}<span>{type}</span></div>

        </div>
      <button className='bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-400 transition-colors duration-200 p-3 font-semibold'
      onClick={()=> {dispatch(AddItem({name, image, id,price, type, qty:1}));
      toast.success("Dish added to cart")}}>
        Add to dish
      </button>
    </div>
  )
}

export default Card
