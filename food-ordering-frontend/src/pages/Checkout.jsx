import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services/orderService';
import { MapPin, ShieldCheck, CreditCard, ShoppingBag, ArrowLeft } from 'lucide-react';

const Checkout = () => {
  const { cart, cartTotal, fetchCart } = useCart();
  const { user, showToast } = useAuth();
  
  const [address, setAddress] = useState(user?.address || '');
  const [paymentMethod, setPaymentMethod] = useState('simulated_card');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.address) {
      setAddress(user.address);
    }
  }, [user]);

  if (!cart || cart.cartItems.length === 0) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 text-center bg-white rounded-3xl border border-slate-100 shadow-md">
        <h2 className="text-xl font-bold text-slate-800 mb-2">No Items to Checkout</h2>
        <p className="text-slate-500 mb-6">Your shopping cart is empty.</p>
        <Link to="/" className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-5 py-2.5 rounded-xl transition">
          Browse Restaurants
        </Link>
      </div>
    );
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!address.trim()) {
      showToast('Delivery address is required', 'error');
      return;
    }

    setSubmitting(true);
    try {
      await orderService.placeOrder(address);
      showToast('Order placed successfully!', 'success');
      // Sync local cart count
      await fetchCart();
      navigate('/orders');
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.message || 'Failed to place order. Please check availability.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 animate-fade-in">
      <Link to="/cart" className="inline-flex items-center gap-1.5 text-slate-500 hover:text-orange-500 font-bold mb-6 transition">
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Cart</span>
      </Link>

      <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight mb-8">Secure Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Checkout Forms */}
        <form onSubmit={handlePlaceOrder} className="lg:col-span-2 space-y-6">
          
          {/* Delivery Details */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-orange-500" />
              <span>Delivery Details</span>
            </h3>
            
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-slate-600 font-medium text-sm">Recipient Name</label>
                <input
                  type="text"
                  disabled
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-500 font-semibold cursor-not-allowed text-sm"
                  value={user?.name || ''}
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-600 font-medium text-sm">Delivery Address</label>
                <textarea
                  required
                  rows="3"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-orange-500 rounded-xl focus:outline-none transition font-medium text-sm"
                  placeholder="Enter complete street name, house/apartment number, ZIP code"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-orange-500" />
              <span>Payment Method</span>
            </h3>

            <div className="space-y-3">
              <label className="border-2 border-orange-500 bg-orange-50/20 p-4 rounded-2xl flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full border-4 border-orange-500 flex items-center justify-center"></div>
                  <div>
                    <span className="font-bold text-slate-800 block text-sm">Cash on Delivery (COD)</span>
                    <span className="text-slate-500 text-xs mt-0.5">Pay in cash when your meal is delivered</span>
                  </div>
                </div>
                <ShieldCheck className="h-6 w-6 text-orange-500" />
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className={`w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-100 transition cursor-pointer flex items-center justify-center gap-2 ${
              submitting ? 'opacity-70 cursor-not-allowed' : ''
            }`}
          >
            {submitting ? (
              <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
            ) : (
              <>
                <span>Place Order (${cartTotal.toFixed(2)})</span>
              </>
            )}
          </button>

        </form>

        {/* Order review */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm sticky top-24">
            <h3 className="text-lg font-bold text-slate-800 mb-4 pb-3 border-b border-slate-50 flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-orange-500" />
              <span>Review Order</span>
            </h3>

            <div className="max-h-60 overflow-y-auto mb-4 space-y-3 pr-2 scrollbar-thin">
              {cart.cartItems.map((item) => (
                <div key={item.id} className="flex justify-between items-center gap-3 text-xs font-semibold">
                  <span className="text-slate-600 truncate max-w-[150px]">{item.foodItemName}</span>
                  <span className="text-slate-400 shrink-0">x {item.quantity}</span>
                  <span className="text-slate-800 shrink-0 ml-auto">${item.price.toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-xs font-medium text-slate-500 border-t border-slate-50 pt-4">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery</span>
                <span className="text-emerald-500 font-bold">FREE</span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-slate-800 pt-3 border-t border-slate-50">
                <span>Amount Due</span>
                <span className="text-orange-500">${cartTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;
