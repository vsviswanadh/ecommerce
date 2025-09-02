import React from 'react';
import { useParams } from 'react-router-dom';
import products from '../data_products';
import { useCart } from '../context/CartContext';

export default function ProductPage(){
  const { id } = useParams();
  const p = products.find(x => String(x.id) === id);
  const { add } = useCart();
  if(!p) return <div className="card">Product not found.</div>;
  return (
    <div className="card" style={{maxWidth:400,margin:'0 auto',padding:0,overflow:'hidden'}}>
      <img src={p.image} alt={p.title} style={{width:'100%',height:220,objectFit:'cover',borderTopLeftRadius:8,borderTopRightRadius:8}} />
      <div style={{padding:16}}>
        <h2 style={{margin:'8px 0'}}>{p.title}</h2>
        <p style={{color:'#6b7280',margin:'8px 0'}}>{p.description}</p>
        <div style={{marginTop:10,fontWeight:800,fontSize:18}}>9{p.price}</div>
        <div style={{marginTop:16}}>
          <button className="btn" onClick={()=>add(p)}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}