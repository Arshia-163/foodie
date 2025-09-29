import React, { useEffect, useState } from 'react';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const email = localStorage.getItem('userEmail');
    if (!email) {
      setLoading(false);
      setError('Please login to view orders');
      return;
    }
    fetch(`http://127.0.0.1:8080/orders/by-user?email=${encodeURIComponent(email)}`)
      .then(r => {
        if (!r.ok) throw new Error('Failed to load orders');
        return r.json();
      })
      .then(data => setOrders(data))
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className='mt-28 text-center'>Loading orders...</div>;
  if (error) return <div className='mt-28 text-center text-red-600'>{error}</div>;

  return (
    <div className='mt-24 px-4 md:px-12 pb-12 min-h-screen bg-gradient-to-r from-orange-100 to-yellow-100'>
      <h1 className='text-3xl font-bold mb-6 text-red-500'>Your Orders</h1>
      {orders.length === 0 && <p>No orders yet.</p>}
      <div className='space-y-6'>
        {orders.map(o => (
          <div key={o.id} className='bg-white rounded-lg shadow p-4 border border-dashed border-red-400'>
            <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-2'>
              <div>
                <p className='font-semibold'>Order ID: <span className='font-mono'>{o.id}</span></p>
                <p className='text-sm text-gray-600'>Status: <span className='font-medium'>{o.orderStatus || (o.paymentSuccess ? 'PLACED' : 'PENDING')}</span></p>
                <p className='text-sm text-gray-600'>Payment: {o.paymentMethod} {o.paymentSuccess ? '✅' : '⏳'}</p>
                <p className='text-sm text-gray-600'>Total: ₹{o.totalAmount?.toFixed(2)}</p>
              </div>
              <div className='text-xs text-gray-500'>Placed: {o.createdAt ? new Date(o.createdAt).toLocaleString() : ''}</div>
            </div>
            <hr className='my-3' />
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-3'>
              {o.items?.map((it, idx) => (
                <div key={idx} className='border rounded p-2 bg-orange-50'>
                  <p className='font-medium'>{it.name}</p>
                  <p className='text-sm'>Qty: {it.quantity} • ₹{it.price} ea</p>
                  <p className='text-xs text-gray-500'>Subtotal: ₹{(it.price * it.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
            <div className='mt-3 text-sm text-gray-600'>Ship to: {o.addressLine1}, {o.city}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderHistory;
