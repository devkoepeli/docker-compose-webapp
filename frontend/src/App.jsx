import { useState } from 'react'
import './App.css'
import { useEffect } from 'react';

const API_BASE = import.meta.env.VITE_API_URL;

function App() {
  const [status, setStatus] = useState("loading...");
  
  useEffect(() => {
    fetch(`${API_BASE}/`)
      .then((r) => r.json())
      .then((data) => setStatus(data.status))
      .catch(() => setStatus("error"));
  }, []);

  return (
    <>
    <div style={{ fontFamily: "system-ui", padding: 24 }}>
      <h1>Frontend</h1>
      <p>API status: {status}</p>
    </div>
    </>
  )
}

export default App
