import React from 'react';
//import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Outlet } from 'react-router-dom';
import Header from './header';
import CartTab from './cartTab';
import { useSelector } from 'react-redux';


const Layout = () => {
    const statusTabCart = useSelector(store => store.cart.statusTab);
    const transF = [
  ' w-[1200px] max-w-full m-auto p-5 transform transition-transform duration-500',
  statusTabCart === false  ? 'translate-x-56' : ''].join(' ');
  return (
    <div className=' flex items-center justify-center bg-zinc-200 '>
        <main className={transF}>
            <Header />
            <Outlet />
        </main>
        <CartTab />
    </div>
  )
}

export default Layout;