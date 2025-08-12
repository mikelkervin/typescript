import React, { useEffect, useState } from 'react';

type Note = { id: number; title: string; body: string };

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    fetch('http://localhost:3000/notes').then(r => r.json()).then(setNotes).catch(()=>{});
  }, []);

  return (
    <div style={{padding:20,fontFamily:'sans-serif'}}>
      <h1>Notes (frontend)</h1>
      {notes.length === 0 ? <p>No notes or server not running.</p> : (
        <ul>{notes.map(n => <li key={n.id}><strong>{n.title}</strong>: {n.body}</li>)}</ul>
      )}
    </div>
  );
}
