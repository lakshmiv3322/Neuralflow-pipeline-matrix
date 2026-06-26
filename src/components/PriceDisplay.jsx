
import React, { useEffect, useRef } from 'react';

export default function PriceDisplay({ basePrice }) {
  const priceRef = useRef(null);

  useEffect(() => {
    const handleUpdate = (e) => {
      const { currency, isAnnual } = e.detail;
      
      let rate = 1;
      let symbol = '$';
      
      if (currency === 'INR') {
        rate = 83.5;
        symbol = '₹';
      } else if (currency === 'EUR') {
        rate = 0.92;
        symbol = '€';
      }

      let calculated = basePrice * rate;
      if (isAnnual) {
        calculated = calculated * 12 * 0.8; 
      }

      if (priceRef.current) {
        priceRef.current.textContent = `${symbol}${Math.round(calculated)}`;
      }
    };

    window.addEventListener('update-global-pricing', handleUpdate);
    

    window.dispatchEvent(new CustomEvent('update-global-pricing', {
      detail: { currency: 'INR', isAnnual: false }
    }));

    return () => window.removeEventListener('update-global-pricing', handleUpdate);
  }, [basePrice]);

  return (
    <span ref={priceRef} className="text-4xl font-extrabold tracking-tight text-white">
      {`$${basePrice}`}
    </span>
  );
}