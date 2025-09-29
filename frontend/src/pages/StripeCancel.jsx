import React, { useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';

const StripeCancel = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');

  useEffect(()=>{
    
  },[orderId]);

  return (
    <div className="mt-28 max-w-lg mx-auto p-6 bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-4 text-red-600">Payment Cancelled</h1>
      <p className="mb-4">Your payment was cancelled. {(orderId) ? 'Order is still pending and will auto-expire if not paid.' : ''}</p>
      <div className="flex gap-4">
        <Link to="/cart" className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">Try Again</Link>
        <Link to="/menu" className="px-4 py-2 border rounded hover:bg-gray-50">Browse More</Link>
      </div>
    </div>
  );
};

export default StripeCancel;