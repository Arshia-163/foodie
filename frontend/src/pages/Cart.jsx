import React, { useContext, useState, useMemo } from 'react';
import { CartContext } from '../context/CartContext';
import { toast, Toaster } from 'react-hot-toast';


const Cart = () => {


  const { cartItems, removeFromCart, updateQuantity, clearCart } = useContext(CartContext);
  const [showCheckout, setShowCheckout] = useState(false);
  const [address, setAddress] = useState({
    fullName: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    postalCode: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [placing, setPlacing] = useState(false);
  const [step, setStep] = useState(1); // 1=address, 2=payment/review

  const errors = useMemo(()=>{
    const e = {};
    if(step===1){
      if(!address.fullName.trim()) e.fullName='Name required';
      if(!/^\+?\d[\d\s-]{6,14}$/.test(address.phone.trim())) e.phone='Valid phone required';
      if(!address.addressLine1.trim()) e.addressLine1='Required';
      if(!address.city.trim()) e.city='Required';
      if(!address.state.trim()) e.state='Required';
      if(!/^\d{4,6}$/.test(address.postalCode.trim())) e.postalCode='PIN 4-6 digits';
    }
    return e;
  },[address, step]);

  if (!cartItems) {
    return <div className="text-center mt-16 text-xl">Loading...</div>;
  }

  const totalPrice = cartItems.reduce(
    (total, item) => total + (item.price || 0) * (item.quantity || 1),
    0
  );

  const handleCheckoutClick = () => {
    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    setShowCheckout(true);
  };

  const handlePlaceOrder = async () => {
    if(Object.keys(errors).length>0){
      toast.error('Please fix form errors');
      return;
    }
    setPlacing(true);
    try {
      const userEmail = localStorage.getItem('userEmail') || '';
      const userName = localStorage.getItem('userName') || userEmail?.split('@')[0] || 'Guest';
      const payload = {
        userName,
        userEmail,
        addressLine1: address.addressLine1,
        addressLine2: address.addressLine2,
        city: address.city,
        state: address.state,
        postalCode: address.postalCode,
        paymentMethod,
        items: cartItems.map(ci => ({
          id: ci.id,
          name: ci.name,
          price: ci.price,
          quantity: ci.quantity
        }))
      };
      if(paymentMethod === 'STRIPE') {
        // call checkout endpoint to get redirect URL
        const res = await fetch('http://127.0.0.1:8080/orders/checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if(!res.ok) throw new Error('Failed to start Stripe checkout');
        const data = await res.json();
        if(!data.checkoutUrl){
          throw new Error('No checkout URL returned');
        }
        toast.loading('Redirecting to secure payment...');
        // don't clear cart until success; store pending order id
        sessionStorage.setItem('pendingStripeOrderId', data.orderId);
        window.location.href = data.checkoutUrl;
        return; // stop further execution
      } else {
        // COD flow
        const res = await fetch('http://127.0.0.1:8080/orders/place', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error('Failed to place order');
        const data = await res.json();
        toast.success(`🎉 Order #${data.orderId} placed (Cash on Delivery)`);
        clearCart();
        setShowCheckout(false);
        setStep(1);
        setAddress({fullName:'',phone:'',addressLine1:'',addressLine2:'',city:'',state:'',postalCode:''});
      }
    } catch (e) {
      toast.error(e.message);
    } finally {
      setPlacing(false);
    }
  };

  return (
    <>
    <div className="flex flex-col md:flex-row gap-8 p-4 md:p-8 mt-20 bg-gradient-to-r from-orange-100 to-yellow-100">
<Toaster/> 
      <div className="flex-1 bg-white p-4 md:p-6 rounded-lg shadow-md border-1 border-dashed border-red-500">
        <h2 className="text-xl md:text-2xl font-bold mb-6">Your Cart</h2>
        {cartItems.length === 0 ? (
          <p className="text-gray-500">Your cart is empty.</p>
        ) : (
          cartItems.map((item) => (
            <div
              key={item.id || Math.random()}
              className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 border-b pb-4 mb-4"
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={item.name || "Product"}
                  className="w-26 h-26 sm:w-32 sm:h-32 object-cover rounded border-1 border-dashed border-red-500"
                />
              )}
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-base md:text-lg font-bold">{item.name || "Unnamed Product"}</h3>
                <p className="text-gray-500 text-sm">Size: XL</p>


                <div className="text-red-500 font-bold text-base md:text-lg mt-2 sm:mt-0">
                 ₹{item.price || 0}  &nbsp;
                <del className='text-gray-600 font-light text-[14px]'> ₹{(item.price * 0.35).toFixed(0) || 0} &nbsp;
                 </del> 
                  <span className='text-green-600 font-semibold text-[14px]'> 35% Off 1 offer available</span>
                 </div>


                <p className="text-gray-600 text-sm mt-1">Seller: maniaclife</p>
                <div className="flex justify-center sm:justify-start items-center gap-2 mt-3">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="px-2 py-1 bg-gray-200 hover:bg-gray-300 rounded"
                  >
                    -
                  </button>
                  <span className="px-3">{item.quantity || 1}</span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="px-2 py-1 bg-gray-200 hover:bg-gray-300 rounded"
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="ml-2 text-blue-600 hover:underline text-sm"
                  >
                    REMOVE
                  </button>
                </div>
              </div>
              
            </div>
          ))
        )}
      </div>


      <div className="w-full md:w-1/3 bg-white p-4 md:p-6 rounded-lg shadow-md h-fit border-1 border-dashed border-red-500">
        <h2 className="text-xl md:text-2xl font-bold mb-6">PRICE DETAILS</h2>
        <div className="flex justify-between text-sm md:text-base mb-2">
          <span>Price ({cartItems.length} item)</span>
          <span>₹{totalPrice.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm md:text-base mb-2">
          <span>Discount</span>
          <span className="text-green-600">-₹3.00</span>
        </div>
        <div className="flex justify-between text-sm md:text-base mb-2">
          <span>Platform Fee</span>
          <span>₹3</span>
        </div>
        <div className="flex justify-between text-sm md:text-base mb-2">
          <span>Delivery Charges</span>
          <span className="text-green-600">FREE</span>
        </div>
        <hr className="my-4" />
        <div className="flex justify-between font-bold text-base md:text-lg">
          <span>Total</span>
          <span>₹{totalPrice.toFixed(2)}</span>
        </div>
        {!showCheckout && (
          <button onClick={handleCheckoutClick} className="mt-6 bg-red-500 hover:bg-red-600 w-full text-white py-2 md:py-3 rounded-lg text-base md:text-lg font-semibold">
            CHECKOUT
          </button>
        )}
      </div>
  </div>
  {showCheckout && (
      <div className="fixed inset-0 z-50 flex items-start md:items-center justify-center bg-black/40 backdrop-blur-sm p-4">
        <div className="bg-white w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden animate-[fadeIn_.3s_ease]">
          <div className="flex justify-between items-center px-6 py-4 border-b bg-gradient-to-r from-red-500 to-orange-500 text-white">
            <h2 className="text-lg font-semibold flex items-center gap-2">Checkout
              <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">Step {step} of 2</span>
            </h2>
            <button onClick={()=>{setShowCheckout(false); setStep(1);}} className="text-white/90 hover:text-white text-xl leading-none">×</button>
          </div>

          <div className="px-6 py-5 max-h-[70vh] overflow-y-auto custom-scrollbar">
            {step===1 && (
              <div className="space-y-5">
                <h3 className="text-xl font-semibold text-gray-800">Delivery Address</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Full Name *</label>
                    <input className={`mt-1 w-full border px-3 py-2 rounded focus:ring-2 focus:ring-orange-400 outline-none ${errors.fullName?'border-red-400':'border-gray-300'}`} value={address.fullName} onChange={e=>setAddress({...address,fullName:e.target.value})} placeholder="e.g. Riya Sharma" />
                    {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Phone *</label>
                    <input className={`mt-1 w-full border px-3 py-2 rounded focus:ring-2 focus:ring-orange-400 outline-none ${errors.phone?'border-red-400':'border-gray-300'}`} value={address.phone} onChange={e=>setAddress({...address,phone:e.target.value})} placeholder="10 digit mobile" />
                    {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Address Line 1 *</label>
                  <input className={`mt-1 w-full border px-3 py-2 rounded focus:ring-2 focus:ring-orange-400 outline-none ${errors.addressLine1?'border-red-400':'border-gray-300'}`} value={address.addressLine1} onChange={e=>setAddress({...address,addressLine1:e.target.value})} placeholder="House / Flat / Building" />
                  {errors.addressLine1 && <p className="text-xs text-red-500 mt-1">{errors.addressLine1}</p>}
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Address Line 2</label>
                  <input className="mt-1 w-full border px-3 py-2 rounded focus:ring-2 focus:ring-orange-200 outline-none border-gray-300" value={address.addressLine2} onChange={e=>setAddress({...address,addressLine2:e.target.value})} placeholder="Area / Landmark (optional)" />
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">City *</label>
                    <input className={`mt-1 w-full border px-3 py-2 rounded focus:ring-2 focus:ring-orange-400 outline-none ${errors.city?'border-red-400':'border-gray-300'}`} value={address.city} onChange={e=>setAddress({...address,city:e.target.value})} />
                    {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">State *</label>
                    <input className={`mt-1 w-full border px-3 py-2 rounded focus:ring-2 focus:ring-orange-400 outline-none ${errors.state?'border-red-400':'border-gray-300'}`} value={address.state} onChange={e=>setAddress({...address,state:e.target.value.toUpperCase()})} />
                    {errors.state && <p className="text-xs text-red-500 mt-1">{errors.state}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">PIN *</label>
                    <input className={`mt-1 w-full border px-3 py-2 rounded focus:ring-2 focus:ring-orange-400 outline-none ${errors.postalCode?'border-red-400':'border-gray-300'}`} value={address.postalCode} onChange={e=>setAddress({...address,postalCode:e.target.value.replace(/[^0-9]/g,'')})} maxLength={6} />
                    {errors.postalCode && <p className="text-xs text-red-500 mt-1">{errors.postalCode}</p>}
                  </div>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <button onClick={()=>{setShowCheckout(false); setStep(1);}} className="text-sm px-4 py-2 rounded border hover:bg-gray-100">Cancel</button>
                  <button disabled={Object.keys(errors).length>0} onClick={()=>setStep(2)} className="text-sm px-6 py-2 rounded bg-red-500 text-white font-semibold disabled:opacity-40 hover:bg-red-600 transition">Continue »</button>
                </div>
              </div>
            )}

            {step===2 && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-800">Review & Payment</h3>
                <div className="bg-orange-50 border border-dashed border-orange-300 rounded p-4">
                  <p className="font-semibold text-gray-700 mb-2">Shipping To:</p>
                  <p className="text-sm text-gray-600 leading-snug">{address.fullName} • {address.phone}<br/>{address.addressLine1}{address.addressLine2? ', '+address.addressLine2:''}<br/>{address.city}, {address.state} - {address.postalCode}</p>
                  <button onClick={()=>setStep(1)} className="mt-2 text-xs text-red-500 underline">Edit Address</button>
                </div>
                <div>
                  <p className="font-semibold mb-2">Payment Method</p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div onClick={()=>setPaymentMethod('COD')} className={`cursor-pointer border rounded-lg p-4 flex items-center gap-3 transition shadow-sm ${paymentMethod==='COD'?'border-red-500 ring-2 ring-red-200 bg-red-50':'hover:border-red-300'}`}>
                      <div className="w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center font-bold">₹</div>
                      <div>
                        <p className="font-semibold">Cash on Delivery</p>
                        <p className="text-xs text-gray-500">Pay with cash / UPI when delivered</p>
                      </div>
                    </div>
                    <div onClick={()=>setPaymentMethod('STRIPE')} className={`cursor-pointer border rounded-lg p-4 flex items-center gap-3 transition shadow-sm ${paymentMethod==='STRIPE'?'border-indigo-500 ring-2 ring-indigo-200 bg-indigo-50':'hover:border-indigo-300'}`}>
                      <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">💳</div>
                      <div>
                        <p className="font-semibold">Card / Online (Stripe)</p>
                        <p className="text-xs text-gray-500">Secure card / wallet payment</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="border rounded-lg p-4 bg-gray-50">
                  <p className="font-semibold mb-2">Order Summary</p>
                  <ul className="divide-y text-sm">
                    {cartItems.map(ci=> (
                      <li key={ci.id} className="py-1 flex justify-between"><span className="truncate pr-2">{ci.name} × {ci.quantity}</span><span>₹{(ci.price*ci.quantity).toFixed(2)}</span></li>
                    ))}
                  </ul>
                  <div className="mt-2 flex justify-between font-semibold text-gray-700 border-t pt-2">
                    <span>Total</span>
                    <span>₹{totalPrice.toFixed(2)}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <button onClick={()=>setStep(1)} className="text-sm px-4 py-2 rounded border hover:bg-gray-100">« Back</button>
                  <button disabled={placing} onClick={handlePlaceOrder} className="text-sm px-8 py-2 rounded bg-green-600 text-white font-semibold disabled:opacity-50 hover:bg-green-700 transition">
                    {placing ? 'Placing...' : paymentMethod==='COD' ? 'Place Order' : 'Pay & Place'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    )}
    </>
  );
};

export default Cart;
