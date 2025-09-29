import React, { useEffect, useState, useContext } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { toast, Toaster } from 'react-hot-toast';
import { CartContext } from '../context/CartContext';

const StripeSuccess = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');
  const sessionId = searchParams.get('session_id');
  const [status, setStatus] = useState('Verifying payment...');
  const [done, setDone] = useState(false);
  const { clearCart } = useContext(CartContext);

  useEffect(()=>{
    
    clearCart();
    if(!orderId){
      setStatus('Missing order reference.');
      return;
    }
    const verify = async()=>{
      try {
        const res = await fetch(`http://127.0.0.1:8080/orders/mark-paid?orderId=${orderId}`, { method: 'POST' });
        const data = await res.json();
        if(res.ok && data.paymentSuccess){
          setStatus('Payment successful! Your order is confirmed.');
          toast.success('Payment confirmed');
        } else {
          setStatus('Payment pending. We will update once confirmed.');
          toast('Payment still pending, will auto-update once Stripe confirms.');
        }
      } catch(e){
        setStatus('Could not verify payment yet. Please refresh later.');
      } finally {
        setDone(true);
        sessionStorage.removeItem('pendingStripeOrderId');
      }
    };
    verify();
  },[orderId, sessionId, clearCart]);

  return (
    <div className="mt-28 max-w-xl mx-auto p-6 bg-white shadow rounded">
      <Toaster/>
      <h1 className="text-2xl font-bold mb-4 text-green-600">Stripe Payment</h1>
      <p className="mb-4 text-gray-700">Order ID: <span className="font-mono">{orderId || '—'}</span></p>
      <p className="mb-6">{status}</p>
      {done && <div className="flex gap-4">
        <Link to="/orders" className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">View Orders</Link>
        <Link to="/menu" className="px-4 py-2 border rounded hover:bg-gray-50">Continue Shopping</Link>
      </div>}
    </div>
  );
};

export default StripeSuccess;