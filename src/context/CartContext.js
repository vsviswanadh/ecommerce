import React, { createContext, useContext, useReducer } from 'react';

const CartContext = createContext();

const initialState = { items: [] };

function reducer(state, action){
  switch(action.type){
    case 'ADD': {
      const exists = state.items.find(it => it.id === action.item.id);
      if(exists){
        return {...state, items: state.items.map(it => it.id === action.item.id ? {...it, qty: it.qty + 1} : it)};
      }
      return {...state, items: [...state.items, {...action.item, qty:1}] };
    }
    case 'INC':
      return {...state, items: state.items.map(it => it.id===action.id?{...it, qty: it.qty+1}:it)};
    case 'DEC':
      return {...state, items: state.items.map(it => it.id===action.id?{...it, qty: Math.max(1, it.qty-1)}:it)};
    case 'REMOVE':
      return {...state, items: state.items.filter(it => it.id !== action.id)};
    case 'CLEAR':
      return initialState;
    default: return state;
  }
}

export function CartProvider({children}){
  const [state, dispatch] = useReducer(reducer, initialState);

  const add = (item) => dispatch({type:'ADD', item});
  const inc = (id) => dispatch({type:'INC', id});
  const dec = (id) => dispatch({type:'DEC', id});
  const remove = (id) => dispatch({type:'REMOVE', id});
  const clear = () => dispatch({type:'CLEAR'});

  const total = state.items.reduce((s,it)=> s + it.qty * it.price, 0);

  return (
    <CartContext.Provider value={{items: state.items, add, inc, dec, remove, clear, total}}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart(){ return useContext(CartContext); }
