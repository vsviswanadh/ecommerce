import React from 'react';
import { useCart } from '../context/CartContext';

export default function CartComponent(){
  const { items, inc, dec, remove, total } = useCart();
  if(items.length===0) return <div className="card"><p>Your cart is empty.</p></div>;
  return (
    <div className="card">
      <h3>Your Cart</h3>
      <table className="table">
        <thead><tr><th>Item</th><th>Price</th><th>Qty</th><th>Subtotal</th><th></th></tr></thead>
        <tbody>
          {items.map(it=> (
            <tr key={it.id}>
              <td>{it.title}</td>
              <td>₹{it.price}</td>
              <td>
                <button onClick={()=>dec(it.id)}>-</button> {it.qty} <button onClick={()=>inc(it.id)}>+</button>
              </td>
              <td>₹{it.price * it.qty}</td>
              <td><button onClick={()=>remove(it.id)}>Remove</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{marginTop:12, fontWeight:800}}>Total: ₹{total}</div>
    </div>
  );
}