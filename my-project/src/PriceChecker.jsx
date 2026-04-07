import { useEffect, useState } from 'react';
import ProductDetails from './ProductDetails';
import BillingDetails from './BillingDetails';

const PriceChecker = () => {
  useEffect(() => {
    document.title = 'Price Checker';
  }, []);

  const [billingData, setBillingData] = useState(null);

  const handleCalculate = (data) => {
    setBillingData(data);
  };

  const handleReset = () => {
    setBillingData(null);
  };

  return (
    <div>
      <h1>🧮 Price Checker</h1>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '2rem' }}>
        Calculate the total price for your products with real-time validation
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '2rem',
        alignItems: 'start'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #f3e5f5, #e1bee7)',
          padding: '2rem',
          borderRadius: '15px',
          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)'
        }}>
          <h2>📝 Product Details</h2>
          <ProductDetails onCalculate={handleCalculate} onReset={handleReset} />
        </div>

        {billingData && (
          <div style={{
            background: 'linear-gradient(135deg, #e8f5e8, #c8e6c9)',
            padding: '2rem',
            borderRadius: '15px',
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
            animation: 'fadeIn 0.5s ease-in'
          }}>
            <h2>💰 Billing Summary</h2>
            <BillingDetails data={billingData} />
          </div>
        )}
      </div>

      {!billingData && (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          background: 'linear-gradient(135deg, #fff3e0, #ffcc02)',
          borderRadius: '15px',
          marginTop: '2rem',
          color: '#f57c00'
        }}>
          <h3>👆 Fill out the form above to see your billing details!</h3>
          <p>Enter product information and click "Calculate" to get started.</p>
        </div>
      )}
    </div>
  );
};

export default PriceChecker;