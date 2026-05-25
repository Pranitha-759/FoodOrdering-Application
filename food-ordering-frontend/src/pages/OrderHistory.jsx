import React, { useState, useEffect } from 'react';
import { orderService } from '../services/orderService';
import { useAuth } from '../context/AuthContext';
import { ShoppingBag, Eye, XCircle, Calendar, MapPin, CheckCircle2, ChevronRight } from 'lucide-react';

const OrderHistory = () => {
  const { showToast } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const data = await orderService.getOrders();
      setOrders(data);
    } catch (err) {
      console.error("Failed to fetch order history", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;
    try {
      const updated = await orderService.cancelOrder(orderId);
      showToast('Order cancelled successfully.', 'success');
      
      // Update local list
      setOrders(prev => prev.map(o => o.id === orderId ? updated : o));
      if (selectedOrder?.id === orderId) {
        setSelectedOrder(updated);
      }
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to cancel order.', 'error');
    }
  };

  // Helper to render order tracking timeline
  const renderTimeline = (status) => {
    const steps = ['PENDING', 'CONFIRMED', 'PREPARING', 'OUT_FOR_DELIVERY', 'DELIVERED'];
    
    if (status === 'CANCELLED') {
      return (
        <div className="flex items-center gap-2 text-rose-500 bg-rose-50 border border-rose-200 px-4 py-3 rounded-2xl font-bold text-sm w-full justify-center">
          <XCircle className="h-5 w-5" />
          <span>ORDER CANCELLED</span>
        </div>
      );
    }

    const currentIdx = steps.indexOf(status);

    return (
      <div className="w-full pt-4 pb-8">
        <div className="flex items-center justify-between relative max-w-xl mx-auto">
          {/* Connector Line */}
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-slate-100 -z-10"></div>
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-orange-500 -z-10 transition-all duration-500"
            style={{ width: `${(currentIdx / (steps.length - 1)) * 100}%` }}
          ></div>

          {steps.map((step, idx) => {
            const isCompleted = idx <= currentIdx;
            const isActive = idx === currentIdx;
            
            return (
              <div key={step} className="flex flex-col items-center relative">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow transition duration-300 ${
                  isCompleted 
                    ? 'bg-orange-500 text-white ring-4 ring-orange-100' 
                    : 'bg-white text-slate-400 border-2 border-slate-200'
                }`}>
                  {isCompleted ? <CheckCircle2 className="h-4 w-4" /> : idx + 1}
                </div>
                <span className={`absolute top-10 text-[9px] sm:text-xs font-bold tracking-tight whitespace-nowrap ${
                  isActive ? 'text-orange-500' : isCompleted ? 'text-slate-800' : 'text-slate-400'
                }`}>
                  {step.replace(/_/g, ' ')}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 animate-fade-in flex flex-col md:flex-row gap-8">
      
      {/* List Area */}
      <div className="flex-grow md:w-3/5">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Order History</h1>
          <p className="text-slate-500 mt-1">Track and manage your past meals</p>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2].map(n => (
              <div key={n} className="bg-white h-24 rounded-2xl shadow animate-pulse"></div>
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 max-w-md mx-auto">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-400 mb-4">
              <ShoppingBag className="h-8 w-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">No Orders Yet</h3>
            <p className="text-slate-500 text-sm mt-1">You haven't ordered anything yet. Time to place your first order!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const date = new Date(order.createdAt).toLocaleDateString('en-US', {
                month: 'short', day: 'numeric', year: 'numeric'
              });
              const isSelected = selectedOrder?.id === order.id;

              return (
                <div 
                  key={order.id}
                  onClick={() => setSelectedOrder(order)}
                  className={`bg-white p-5 rounded-3xl border transition shadow-sm hover:shadow cursor-pointer flex items-center justify-between gap-4 ${
                    isSelected ? 'border-orange-500 ring-2 ring-orange-50' : 'border-slate-100 hover:border-slate-200'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span className="font-extrabold text-slate-800 text-base">Order #{order.id}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                        order.orderStatus === 'DELIVERED' ? 'bg-emerald-50 text-emerald-600' :
                        order.orderStatus === 'CANCELLED' ? 'bg-rose-50 text-rose-600' :
                        'bg-amber-50 text-amber-600'
                      }`}>
                        {order.orderStatus.replace(/_/g, ' ')}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-400 text-xs font-semibold">
                      <span className="flex items-center gap-0.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {date}
                      </span>
                      <span>•</span>
                      <span>{order.orderItems.length} items</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-extrabold text-orange-500 text-lg">${order.totalAmount.toFixed(2)}</span>
                    <ChevronRight className="h-5 w-5 text-slate-400" />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Details Area */}
      <div className="md:w-2/5">
        {selectedOrder ? (
          <div className="bg-white rounded-3xl border border-slate-100 shadow-lg p-6 sticky top-24 animate-fade-in">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-50">
              <div>
                <h3 className="font-extrabold text-slate-800 text-lg">Order Details</h3>
                <span className="text-slate-400 text-xs font-semibold">ID: #{selectedOrder.id}</span>
              </div>
              
              {/* Cancel Button */}
              {(selectedOrder.orderStatus === 'PENDING' || selectedOrder.orderStatus === 'CONFIRMED') && (
                <button
                  onClick={() => handleCancelOrder(selectedOrder.id)}
                  className="bg-rose-50 hover:bg-rose-100 text-rose-600 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer"
                >
                  Cancel Order
                </button>
              )}
            </div>

            {/* Timeline */}
            <div className="mb-8">
              <h4 className="font-bold text-slate-700 text-xs uppercase tracking-wider mb-4">Delivery Progress</h4>
              {renderTimeline(selectedOrder.orderStatus)}
            </div>

            {/* Delivery address */}
            <div className="mb-6 p-4 bg-slate-50 rounded-2xl space-y-1.5 border border-slate-100">
              <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                <MapPin className="h-3 w-3 text-orange-500" />
                <span>Delivery Address</span>
              </span>
              <p className="text-slate-700 text-sm font-semibold leading-relaxed">
                {selectedOrder.deliveryAddress}
              </p>
            </div>

            {/* Items Ordered */}
            <div>
              <h4 className="font-bold text-slate-700 text-xs uppercase tracking-wider mb-3">Items Ordered</h4>
              <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                {selectedOrder.orderItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-center gap-4 text-xs font-bold border-b border-slate-50 pb-2">
                    <div className="flex-grow">
                      <span className="text-slate-800 block">{item.foodItemName}</span>
                      <span className="text-slate-400 text-[10px]">Qty: {item.quantity}</span>
                    </div>
                    <span className="text-slate-700 font-extrabold">${item.price.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Total pricing */}
            <div className="flex justify-between items-center mt-6 pt-4 border-t border-slate-100">
              <span className="font-extrabold text-slate-800 text-base">Total Cost</span>
              <span className="font-black text-orange-500 text-2xl">${selectedOrder.totalAmount.toFixed(2)}</span>
            </div>

          </div>
        ) : (
          <div className="bg-slate-50 border border-dashed border-slate-200 rounded-3xl p-12 text-center text-slate-400 sticky top-24">
            <ShoppingBag className="h-10 w-10 mx-auto text-slate-300 mb-3" />
            <p className="font-semibold text-sm">Select an order from the list to view timeline details and items.</p>
          </div>
        )}
      </div>

    </div>
  );
};

export default OrderHistory;
