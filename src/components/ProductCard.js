import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({p, onAdd}){
  return (
    <div className="card" style={{padding:0, overflow:'hidden', boxShadow:'0 2px 16px rgba(0,0,0,0.18)'}}>
      <img src={process.env.PUBLIC_URL + '/' + p.image} alt={p.title} style={{width:'100%',height:220,objectFit:'cover',background:'#23262f'}} />
      <div style={{padding:'18px 16px'}}>
        <h3 style={{margin:'8px 0',color:'#fff',fontWeight:600,fontSize:20}}>{p.title}</h3>
        <p style={{color:'#a1a1aa',margin:'8px 0',fontSize:15}}>{p.description}</p>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:16}}>
          <div style={{fontWeight:800,fontSize:22,color:'#60a5fa'}}>9{p.price}</div>
          <div style={{display:'flex',gap:8}}>
            <Link to={'/product/' + p.id} className="btn" style={{background:'#23262f',color:'#60a5fa',border:'1px solid #60a5fa'}}>Details</Link>
            <button className="btn" onClick={()=>onAdd(p)} style={{background:'#60a5fa',color:'#181a20'}}>Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}