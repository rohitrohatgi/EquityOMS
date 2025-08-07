import React from 'react';
import OrderBlotter from './OrderBlotter';

function App() {
  return (
    <div style={{ maxWidth: 1000, margin: '2em auto', fontFamily: 'sans-serif' }}>
      <h1>Equity Order Management</h1>
      <OrderBlotter />
    </div>
  );
}

export default App;
