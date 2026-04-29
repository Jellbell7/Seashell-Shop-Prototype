import React from 'react';
//import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import CartItem from './cartItem';
import { toggleStatusTab } from '../stores/cart';




const CartTab = () => {
    const carts = useSelector(store => store.cart.items);
    const statusTab = useSelector(store => store.cart.statusTab);
    const dispatch = useDispatch();
    const handleCloseTabCart = () => {
        dispatch(toggleStatusTab);
    }
    const transF = [
  'fixed top-0 right-0 bg-white shadow-2xl w-80 h-full grid grid-rows-[60px_1fr_60px] transform transition-transform duration-500',
  statusTab === false  ? 'translate-x-full' : ''].join(' ');
  return (
    <div className={transF}>
      <h2 className='p-5 text-black text-2xl'>Shopping Cart</h2>
      <div className='p-5'>
            {carts.map((item,key) =>
                <CartItem key={key} data={item}/>
            )}
      </div>
      <div className='grid grid-cols-2'>
        <button className='bg-gray text-black' onClick={handleCloseTabCart}>CLOSE</button>
        <button className='bg-zinc text-black'>CHECKOUT</button>

      </div>
    </div>
  );
}

export default CartTab;