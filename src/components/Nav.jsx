import React, { useContext, useEffect } from 'react'
import { MdFastfood } from "react-icons/md";
import { FaSearch } from "react-icons/fa";
import { MdShoppingBag } from "react-icons/md";
import { dataContext } from '../context/userContext';
import { food_items } from '../food';
import { useSelector } from 'react-redux';

function Nav() {
  let {input, setInput, Cate, setCate, showCart, setShowCart}= useContext(dataContext)

  useEffect(() => {
    const filtered = food_items.filter(item => item.food_name.includes(input) || item.food_name.toLowerCase().includes(input))
    setCate(filtered)
  }, [input])

  let items = useSelector(state => state.cart)
  

  return (
    <div className='w-full h-[100px] flex items-center justify-between px-5 md:px-8' >

      <div className='w-[60px] h-[60px] flex items-center justify-center bg-white rounded-md shadow-xl' >
        <MdFastfood  className='w-[30px] h-[30px] text-green-500'/>
      </div>

      <form className='w-[45%] h-[60px] bg-white flex items-center px-5 gap-5 rounded-md shadow-lg md:w-[65%]'
      onSubmit={(e) => e.preventDefault()}>
        <input 
          type="text" 
          placeholder='Search Items... ' 
          className='w-[100%] outline-none text-[16px] md:text-[20px]' 
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <FaSearch />
      </form>

      <div className='w-[60px] h-[60px] flex items-center justify-center bg-white rounded-md shadow-xl relative'
       onClick={()=>{setShowCart(true)}}>
        <span className='absolute top-0 right-2 text-green-500 font-semibold'>{items.length}</span>
           <MdShoppingBag  className='w-[30px] h-[30px] text-green-500'/>
      </div>
    </div>
  )
}

export default Nav
