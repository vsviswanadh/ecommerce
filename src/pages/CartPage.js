import React from 'react';
import CartComponent from '../components/Cart';
import { Link } from 'react-router-dom';

export default function CartPage(){
  return (
    <div>
      <h2>Your Cart</h2>
      <CartComponent />
      <div style={{marginTop:12}}><Link to="/checkout" className="btn">Proceed to Checkout</Link></div>
    </div>
  );
}