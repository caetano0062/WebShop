
"use client";
import { useState } from 'react';

export default function LikeButton() {
  const [curtidas, setCurtidas] = useState(0);

  return (
    <button 
      onClick={() => setCurtidas(curtidas + 1)}
      style={{ padding: '8px 12px', cursor: 'pointer', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '5px', marginTop: '10px' }}
    >
      ❤️ Curtir ({curtidas})
    </button>
  );
}