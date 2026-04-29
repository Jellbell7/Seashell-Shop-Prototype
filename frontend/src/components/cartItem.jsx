import React, {useState, useEffect} from "react";
import { products } from "../products";
import { useDispatch } from "react-redux";
import { changeQuantity } from "../stores/cart";


const CartItem = (props) => {
    const {productId, quantity} = props.data;
    const [detail, setDetail] = useState([]);
    const dispatch = useDispatch();

    useEffect(() => {
        const findDetail = products.filter(product => product.id === productId);
         //const findDetail = products.filter(product => product.slug === slug);
        setDetail(findDetail[0]);
    },[productId])
    const handleMinusQuantity = () => {
        console.log('change -');
        dispatch(changeQuantity({
            productId: productId,
            quantity: quantity -1
        }));
    }
    const handlePlusQuantity = () => {
            console.log('change +');
        dispatch(changeQuantity({
            productId: productId,
            quantity: quantity +1
        }));
    }
    //console.log(detail);
    return (
        <div className='flex justify-between items-center bg-slate-600 text-white p-2 border-b-2 border-slate-700 gap-5'>
        <img src={detail.image} alt='' className='w-12' />
        <h3>{detail.name}</h3>
        <p>${detail.price * quantity}</p>
        <div className="w-20 flex justify-between">
            <button className='flex rounded-full w-6 h-6 items-center text-black' onClick={handleMinusQuantity}>-</button>
            <span>{quantity}</span>
            <button className='flex rounded-full w-6 h-6 items-center text-black' onClick={handlePlusQuantity}>+</button>

        </div>

        </div>
    )
       
}
export default CartItem;