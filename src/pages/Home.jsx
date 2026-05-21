import React, { useState, useContext } from 'react'
import Nav from '../components/Nav'
import Categories from '../Category'
import Card from '../components/Card'
import { food_items } from '../food'
import  { dataContext } from '../context/userContext'
import { RxCross2 } from "react-icons/rx";
import Card2 from '../components/Card2'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'


function Home() {
   let {Cate, setCate, input, showCart, setShowCart} = useContext(dataContext)

    function filter(category) {
        if (category === 'All') {
            setCate(food_items)
        } else {
            const filtered = food_items.filter(item => item.food_category === category)
            setCate(filtered)
        }
    }

    let items = useSelector((state) => state.cart)
    console.log(items)

    let subtotal = items.reduce((total, item) => total + item.price * item.qty, 0)

    let deliveryFee = 20;

    let taxes = subtotal * 0.5/100;
    let total = Math.floor(subtotal + deliveryFee + taxes);


    
    

    return (
        <div className='bg-slate-300 w-full min-h-[100vh]'>
            <Nav />
            {!input ?
            <div className='flex flex-wrap justify-center items-center gap-7 w-[100%]'>
                {Categories.map((item) => {
                    return <div className='w-[130px] h-[140px] bg-white rounded-lg shadow-xl p-4 flex flex-col items-start gap-5 justify-start text-[20px] font-semibold text-gray-600 hover:bg-green-200 cursor-pointer transition-all duration-200' 

                    onClick={() => filter(item.name)}>
                         {item.icon}
                        {item.name}
                       

                    </div>
                })}
                </div>: null}

            <div className='w-full flex flex-wrap gap-5 px-5 justify-center items-center pt-8 pb-6'>
                {Cate.length>1 ?
                Cate.map((item) => (
                    <Card 
                        key={item.id}
                        name={item.food_name}
                        image={item.food_image}
                        id={item.id}
                        price={item.price}
                        type={item.food_type}
                    />
                )):<div className='text-center text-green-600 font-semibold text-3xl mt-20'>
                    No dish found ...
                    </div>}
            </div>
            <div className={`w-full md:w-[40vw] h-[100%] fixed top-0 right-0 bg-white shadow-xl p-6 overflow-auto ${showCart ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-400`}>
                <header className='w-[100%] flex justify-between items-center '>
             <span className='text-green-400 text-[18px] font-semibold '>Order Items</span>
             <RxCross2  className='h-[30px] w-[30px] text-green-400 text-[18px] font-semibold cursor-pointer hover:text-gray-600'
             onClick={() => setShowCart(false)}
             />
                </header>
                {items.length>0 ?
                <>
                <div className='w-full mt-9 flex flex-col gap-8'>
                   {items.map((item) => (
                    <Card2  name={item.name} image={item.image} id={item.id} price={item.price} type={item.type} qty={item.qty}/>
                   ))} 
                </div>

                <div className='w-full border-t-2 border-gray-500 mt-7 flex flex-col gap-3 pt-4'>
                    <div className='w-full flex justify-between items-center'>
                        <span className='text-gray-600 font-semibold'>Subtotal:</span>
                        <span className='text-green-400 font-bold'>Rs {subtotal.toFixed(2)}/-</span>
                    </div>
                    <div className='w-full flex justify-between items-center'>
                        <span className='text-gray-600 font-semibold'>Delivery Fee:</span>
                        <span className='text-green-400 font-bold'>Rs {deliveryFee.toFixed(2)}/-</span>
                    </div>
                    <div className='w-full flex justify-between items-center'>
                        <span className='text-gray-600 font-semibold'>Taxes:</span>
                        <span className='text-green-400 font-bold'>Rs {taxes.toFixed(2)}/-</span>
                    </div>
                    <div  className='w-full border-t-2 border-gray-500 mt-2 pt-3 flex justify-between items-center'>
                        <div className='w-full flex justify-between items-center'>
                        <span className='text-gray-600 font-semibold'>Total:</span>
                        <span className='text-green-400 font-bold'>Rs {total.toFixed(2)}/-</span>
                    </div>
                    </div>
                   
                    
                </div>
                <button className='w-full bg-green-400 text-white font-bold py-3 rounded-lg hover:bg-green-500 transition-colors duration-200 gap-3 mt-6'
                onClick={()=>{toast.success("Order placed ..")}}>
                    Place Order
                </button>
                </>: 
                <div className='text-center text-green-400 font-semibold text-xl mt-20'>
                    Empty Cart ...
                    </div>}
            </div>
             
           
        </div>
    )
}

export default Home
