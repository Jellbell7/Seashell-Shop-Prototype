import React from 'react';
//import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { products } from '../products';
import ProductCart from '../components/productCart';


const Home = () => {
    
  return (
    <div>
      <h1 className='text-2xl my-3'>List Products</h1>
      <div className='grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-5'>
        {products.map((product,key) =>
            <ProductCart key={key} data={product}/>
        )}
      </div>
    </div>
  )
}

export default Home;