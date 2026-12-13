import { createContext, useContext, useState, type ReactNode } from 'react';
const Context = createContext<{ids:string[];toggle:(id:string)=>void}>({ids:[],toggle:()=>{}});
export function WishlistProvider({children}:{children:ReactNode}) {
 const [ids,setIds]=useState<string[]>(()=>{try { const v=JSON.parse(localStorage.getItem('lootdeal-wishlist')||'[]');return Array.isArray(v)?v.filter(x=>typeof x==='string'):[] }catch{return []}});
 function toggle(id:string){setIds(old=>{const next=old.includes(id)?old.filter(x=>x!==id):[...old,id];try{localStorage.setItem('lootdeal-wishlist',JSON.stringify(next))}catch{}return next})}
 return <Context.Provider value={{ids,toggle}}>{children}</Context.Provider>;
}
export const useWishlist=()=>useContext(Context);
