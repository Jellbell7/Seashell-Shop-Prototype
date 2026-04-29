import React, {useEffect, useState} from 'react';
//import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { products } from '../products';
import { useDispatch } from 'react-redux';
import { addToCart } from '../stores/cart';


const Detail = () => {
    const { slug } = useParams();
    const [detail, setDetail] = useState([]);
    const [quantity, setQuantity] = useState(1);
    const dispatch = useDispatch();

    useEffect(() => {
        const findDetail = products.filter(product => product.slug === slug);
        if(findDetail.length > 0){
            setDetail(findDetail[0]);
        } else {
            window.location.href = '/';
        }
    }, [slug])
    const handleMinusQuantity = () => {
        setQuantity(quantity-1 < 1 ? 1 : quantity - 1);
    }
    const handlePlusQuantity = () => {
        setQuantity(quantity+1);
    }
    const handleAddToCart = () => {
        dispatch(addToCart({
            productId: detail.id,
            quantity: quantity
        }));
    }
  return (
    <div>
      <h2 className='text-3xl '>Product Detail</h2>
      <div className='grid grid-cols-2 gap-5 mt-5'>
        <div>
            <img src={detail.image} alt='' className='w-full'/>
        </div>
        <div className='flex flex-col gap-5'>
            <h1 className='text-4xl uppercase font-bold text-left'>{detail.name}</h1>
            <p className='font-bold text-3xl'>
                ${detail.price}
            </p>
            <div className='flex gap-5'>
                <div className='flex gap-2 justify-center items-center'>
                    <button className='bg-gray-100 h-full w-10 font-bold text-xl roundered-xl flex justify-center items-center' onClick={handleMinusQuantity}>-</button>
                    <span className='bg-gray-100 h-full w-10 font-bold text-xl roundered-xl flex justify-center items-center'>{quantity}</span>
                    <button className='bg-gray-100 h-full w-10 font-bold text-xl roundered-xl flex justify-center items-center' onClick={handlePlusQuantity}>+</button>

                </div>
                <button className='bg-gray-100 px-7 py-3 font-bold text-xl roundered-xl flex justify-center items-center' onClick={handleAddToCart}>
                    Add to Cart
                </button>
            </div>
            <p>
                {detail.description}
            </p> 
        </div>
      </div>
    </div>
  );
}

export default Detail;