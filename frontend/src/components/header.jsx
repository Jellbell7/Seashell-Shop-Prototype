import React, { useState, useEffect} from 'react';
//import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import iconCart from '../assets/images/shopping-cart.png'
import { useSelector, useDispatch } from 'react-redux';
import { toggleStatusTab } from '../stores/cart';


const Header = () => {
    const  [totalQuantiy, setTotalQuantity] = useState(0);
    const carts = useSelector(store => store.cart.items);
    const dispatch = useDispatch();
    useEffect(() => {
        let total = 0;
        carts.forEach(item => total += item.quantity);
        setTotalQuantity(total);
    },[carts])
    const handleOpenTabCart = () => {
        dispatch(toggleStatusTab());
    }
  return (
    <header className='flex justify-between item-center mb-5'>
      <Link to="/" className='text-xl font-semibold'>Home.</Link>
      <div className='right-60 w-8 h-10 bg-gray-100 rounded-full flex justify-center 
        items-center relative' onClick={handleOpenTabCart}>
        <img src={iconCart} alt='' className='w-6'/>
        <span className='absolute top-2/3 right-1/2 bg-red-500 text-white text-sm w-5 h-5 
        rounded-full flex justify-center items-center'>{totalQuantiy}</span>
      </div>
    </header>
  );
}

export default Header;