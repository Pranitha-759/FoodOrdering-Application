import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

const Cart = () => {
  const { cart, cartCount, cartTotal, updateQuantity, removeFromCart, clearCart, loading } = useCart();

  if (loading && !cart) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500 mx-auto"></div>
        <p className="mt-4 text-slate-500 font-medium">Fetching your shopping cart...</p>
      </div>
    );
  }

  if (!cart || cart.cartItems.length === 0) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 text-center bg-white rounded-3xl shadow-md border border-slate-100 animate-fade-in">
        <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto text-orange-500 mb-6">
          <ShoppingBag className="h-8 w-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Your Cart is Empty</h2>
        <p className="text-slate-500 mb-8">Add items from your favorite restaurants to place an order.</p>
        <Link 
          to="/" 
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-xl inline-flex items-center gap-2 transition shadow-md shadow-orange-100"
        >
          <span>Browse Restaurants</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Shopping Cart</h1>
          <p className="text-slate-500 mt-1">Review items in your order</p>
        </div>
        <button
          onClick={clearCart}
          className="text-slate-400 hover:text-rose-600 text-sm font-semibold flex items-center gap-1 transition cursor-pointer"
        >
          <Trash2 className="h-4 w-4" />
          <span>Clear Cart</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Cart Item Grid */}
        <div className="lg:col-span-2 space-y-4">
          {cart.cartItems.map((item) => (
            <div 
              key={item.id}
              className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition flex flex-col sm:flex-row items-center justify-between gap-6"
            >
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <img 
                  src={item.foodItemImageUrl || 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=200&q=80'} 
                  alt={item.foodItemName} 
                  className="w-20 h-20 rounded-xl object-cover bg-slate-100 shrink-0"
                />
                <div>
                  <h3 className="font-bold text-slate-800 text-base">{item.foodItemName}</h3>
                  <p className="text-slate-400 text-xs mt-1 line-clamp-1 max-w-sm">{item.foodItemDescription}</p>
                  <span className="text-orange-500 font-bold text-sm block mt-1">${item.foodItemPrice.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex items-center justify-between w-full sm:w-auto gap-8 border-t sm:border-t-0 pt-4 sm:pt-0">
                
                {/* Quantity adjustments */}
                <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-1.5 hover:bg-slate-100 text-slate-500 cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center font-bold text-slate-800 text-xs">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-1.5 hover:bg-slate-100 text-slate-500 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-extrabold text-slate-800">${item.price.toFixed(2)}</span>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-slate-300 hover:text-rose-600 transition cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Pricing Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm sticky top-24">
            <h3 className="text-lg font-bold text-slate-800 mb-4 pb-3 border-b border-slate-50">Order Summary</h3>
            
            <div className="space-y-3 text-sm font-medium text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal ({cartCount} items)</span>
                <span className="text-slate-800">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span className="text-emerald-500 font-bold">FREE</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span className="text-slate-800">$0.00</span>
              </div>
              
              <div className="flex justify-between text-base font-extrabold text-slate-800 pt-4 border-t border-slate-50">
                <span>Total Amount</span>
                <span className="text-orange-500 text-lg">${cartTotal.toFixed(2)}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              className="mt-6 w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-orange-100 transition cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link 
              to="/" 
              className="mt-3 block text-center text-orange-500 hover:text-orange-600 text-sm font-bold transition"
            >
              Continue Shopping
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Cart;
