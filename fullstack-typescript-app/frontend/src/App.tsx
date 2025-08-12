import React, { useEffect, useState } from 'react';
export default function App(){
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(()=>{ fetch('http://localhost:4000/health').then(r=>r.json()).then(()=>setOk(true)).catch(()=>setOk(false)) },[]);
  return <div style={{padding:20}}><h1>Fullstack App</h1><p>Backend reachable: {ok===null?'...':ok? 'Yes':'No'}</p></div>;
}
