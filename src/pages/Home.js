import React from 'react';
import products from '../data_products';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';

export default function Home(){
  const { add } = useCart();
  return (
    <div>
      <h2>Products</h2>
      <div className="grid">
        {products.map(p => <ProductCard key={p.id} p={p} onAdd={add} />)}
      </div>
    </div>
  );
}