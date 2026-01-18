// Simple test version - uncomment this in main.jsx to test
import React from 'react';

function App() {
  return (
    <div style={{ 
      padding: '50px', 
      textAlign: 'center',
      fontFamily: 'Arial, sans-serif',
      minHeight: '100vh',
      background: '#faf8f5'
    }}>
      <h1 style={{ 
        color: '#d4a574', 
        fontSize: '48px', 
        marginBottom: '20px' 
      }}>
        ✅ Abi Tex Daily
      </h1>
      <p style={{ fontSize: '20px', color: '#333', marginBottom: '10px' }}>
        React is working!
      </p>
      <p style={{ fontSize: '16px', color: '#666' }}>
        If you see this, the basic setup is correct.
      </p>
      <div style={{ marginTop: '30px', padding: '20px', background: 'white', borderRadius: '8px' }}>
        <p style={{ color: '#666' }}>
          Check browser console (F12) for any errors.
        </p>
      </div>
    </div>
  );
}

export default App;

