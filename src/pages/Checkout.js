import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function Checkout(){
  const { items, total, clear } = useCart();
  const [form, setForm] = useState({name:'',email:'',address:''});
  const nav = useNavigate();

  function submit(e){
    e.preventDefault();
    if(!form.name||!form.email||!form.address) return alert('Fill all fields');
    clear();
    alert('Order placed (demo)');
    nav('/');
  }

  if(items.length===0) return <div className="card">Your cart is empty.</div>;

  return (
    <div className="card">
      <h3>Checkout</h3>
      <form onSubmit={submit} style={{display:'grid',gap:8}}>
        <input className="input" placeholder="Full name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        <input className="input" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        <textarea className="input" placeholder="Address" value={form.address} onChange={e=>setForm({...form,address:e.target.value})} />
        <button className="btn" type="submit">Place Order - ₹{total}</button>
      </form>
    </div>
  );
}