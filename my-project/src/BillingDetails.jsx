const BillingDetails = ({ data }) => {
  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.9)',
      borderRadius: '10px',
      padding: '1.5rem'
    }}>
      <div style={{
        display: 'grid',
        gap: '1rem'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '1rem',
          background: 'linear-gradient(135deg, #e3f2fd, #bbdefb)',
          borderRadius: '8px'
        }}>
          <span style={{ fontWeight: '600', color: '#1976d2' }}>Product Name:</span>
          <span style={{ fontWeight: '500' }}>{data.productName}</span>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '1rem',
          background: 'linear-gradient(135deg, #f3e5f5, #e1bee7)',
          borderRadius: '8px'
        }}>
          <span style={{ fontWeight: '600', color: '#7b1fa2' }}>Quantity:</span>
          <span style={{ fontWeight: '500' }}>{data.quantity}</span>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '1rem',
          background: 'linear-gradient(135deg, #fff3e0, #ffcc02)',
          borderRadius: '8px'
        }}>
          <span style={{ fontWeight: '600', color: '#f57c00' }}>Unit Price:</span>
          <span style={{ fontWeight: '500' }}>${data.unitPrice.toFixed(2)}</span>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '1.5rem',
          background: 'linear-gradient(135deg, #4caf50, #66bb6a)',
          borderRadius: '8px',
          color: 'white',
          fontSize: '1.2rem',
          fontWeight: '700'
        }}>
          <span>Total Price:</span>
          <span>${data.total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default BillingDetails;