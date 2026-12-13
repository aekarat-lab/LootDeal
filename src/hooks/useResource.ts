import { useEffect, useState } from 'react';
export function useResource<T>(loader:()=>Promise<T>){
 const [data,setData]=useState<T>();const [error,setError]=useState(false);const [loading,setLoading]=useState(true);const [attempt,setAttempt]=useState(0);
 useEffect(()=>{let active=true;setLoading(true);setError(false);loader().then(value=>{if(active)setData(value)}).catch(()=>{if(active)setError(true)}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[loader,attempt]);
 return {data,error,loading,retry:()=>setAttempt(n=>n+1)};
}
