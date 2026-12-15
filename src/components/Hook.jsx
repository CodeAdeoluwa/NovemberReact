import { useState, useEffect, useEffectEvent } from 'react';

export default function Hook() {
  const [url, setUrl] = useState('/home');
  const [cartCount, setCartCount] = useState(0);

  const onVisit = useEffectEvent((visitedUrl) => {
    // Replaced placeholder with console.log
    console.log(`Visited: ${visitedUrl} | Cart items: ${cartCount}`);
  });

  useEffect(() => {
    onVisit(url);
  }, [url]);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h3>Current Page: {url}</h3>
      <p>Cart Count: {cartCount}</p>

      {/* Clicking this changes cartCount, NOT url -> NO console log */}
      <button onClick={() => setCartCount((c) => c + 1)}>
        Add to Cart
      </button>

      {/* Clicking these changes url -> TRIGGERS console log with latest cartCount */}
      <div style={{ marginTop: '10px', display: 'flex', gap: '8px' }}>
        <button onClick={() => setUrl('/shoes')}>Go to Shoes</button>
        <button onClick={() => setUrl('/checkout')}>Go to Checkout</button>
      </div>
    </div>
  );
}
