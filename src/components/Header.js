import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Header(){
  const { items } = useCart();
  const count = items.reduce((s,i)=> s + i.qty, 0);
  return (
    <header className="header container" style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
      <div style={{display:'flex',alignItems:'center',gap:16}}>
        <div style={{width:38,height:38,borderRadius:'50%',background:'linear-gradient(135deg,#60a5fa,#3b82f6)',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 2px 8px #3b82f6a0'}}>
          <span style={{color:'#fff',fontWeight:700,fontSize:20}}>E-Shop</span>
        </div>
        <input className="input" style={{width:260}} placeholder="Search products..." />
        <button className="btn" style={{marginLeft:8}}>Search</button>
      </div>
      <div className="nav">
        <Link to="/">Products</Link>
        <Link to="/cart">Cart <span className="badge">{count}</span></Link>
      </div>
    </header>
  );
}