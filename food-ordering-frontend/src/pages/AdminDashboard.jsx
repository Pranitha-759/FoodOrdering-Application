import React, { useState, useEffect } from 'react';
import { adminService } from '../services/adminService';
import { restaurantService } from '../services/restaurantService';
import { foodService } from '../services/foodService';
import { orderService } from '../services/orderService';
import { useAuth } from '../context/AuthContext';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar, Cell, Legend
} from 'recharts';
import { 
  Users, Utensils, ShoppingBag, DollarSign, Plus, Edit2, Trash2, 
  UserX, UserCheck, CheckCircle2, AlertCircle, X 
} from 'lucide-react';

const AdminDashboard = () => {
  const { showToast } = useAuth();
  
  // Dashboard states
  const [activeTab, setActiveTab] = useState('analytics');
  const [analytics, setAnalytics] = useState(null);
  const [orders, setOrders] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [foods, setFoods] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals state
  const [restaurantModalOpen, setRestaurantModalOpen] = useState(false);
  const [editingRestaurant, setEditingRestaurant] = useState(null);
  const [restaurantName, setRestaurantName] = useState('');
  const [restaurantDesc, setRestaurantDesc] = useState('');
  const [restaurantLoc, setRestaurantLoc] = useState('');
  const [restaurantAddr, setRestaurantAddr] = useState('');
  const [restaurantPhone, setRestaurantPhone] = useState('');
  const [restaurantImage, setRestaurantImage] = useState('');
  
  const [foodModalOpen, setFoodModalOpen] = useState(false);
  const [editingFood, setEditingFood] = useState(null);
  const [foodName, setFoodName] = useState('');
  const [foodDesc, setFoodDesc] = useState('');
  const [foodPrice, setFoodPrice] = useState('');
  const [foodCategory, setFoodCategory] = useState('');
  const [foodImage, setFoodImage] = useState('');
  const [foodRestId, setFoodRestId] = useState('');
  const [foodAvailable, setFoodAvailable] = useState(true);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const stats = await adminService.getAnalytics();
      setAnalytics(stats);

      const ordList = await orderService.getAllOrders();
      setOrders(ordList);

      const restList = await restaurantService.getRestaurants();
      setRestaurants(restList);

      const foodList = await foodService.getFoods();
      setFoods(foodList);

      const userList = await adminService.getUsers();
      setUsers(userList);
    } catch (err) {
      console.error("Error fetching admin stats", err);
      showToast('Error loading administrative data.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Restaurant Handlers
  const handleOpenRestaurantModal = (rest = null) => {
    if (rest) {
      setEditingRestaurant(rest);
      setRestaurantName(rest.restaurantName);
      setRestaurantDesc(rest.description || '');
      setRestaurantLoc(rest.location || '');
      setRestaurantAddr(rest.address || '');
      setRestaurantPhone(rest.contactNumber || '');
      setRestaurantImage(rest.imageUrl || '');
    } else {
      setEditingRestaurant(null);
      setRestaurantName('');
      setRestaurantDesc('');
      setRestaurantLoc('');
      setRestaurantAddr('');
      setRestaurantPhone('');
      setRestaurantImage('');
    }
    setRestaurantModalOpen(true);
  };

  const handleSaveRestaurant = async (e) => {
    e.preventDefault();
    const data = {
      restaurantName,
      description: restaurantDesc,
      location: restaurantLoc,
      address: restaurantAddr,
      contactNumber: restaurantPhone,
      imageUrl: restaurantImage,
      active: editingRestaurant ? editingRestaurant.active : true
    };

    try {
      if (editingRestaurant) {
        await restaurantService.updateRestaurant(editingRestaurant.id, data);
        showToast('Restaurant updated successfully', 'success');
      } else {
        await restaurantService.createRestaurant(data);
        showToast('Restaurant created successfully', 'success');
      }
      setRestaurantModalOpen(false);
      fetchDashboardData();
    } catch (err) {
      showToast('Failed to save restaurant', 'error');
    }
  };

  const handleDeleteRestaurant = async (id) => {
    if (!window.confirm('Delete this restaurant and all associated menus?')) return;
    try {
      await restaurantService.deleteRestaurant(id);
      showToast('Restaurant deleted', 'success');
      fetchDashboardData();
    } catch (err) {
      showToast('Failed to delete restaurant', 'error');
    }
  };

  const handleToggleRestaurantStatus = async (id, currentStatus) => {
    try {
      await restaurantService.toggleStatus(id, !currentStatus);
      showToast('Status updated', 'success');
      fetchDashboardData();
    } catch (err) {
      showToast('Failed to toggle status', 'error');
    }
  };

  // Food Handlers
  const handleOpenFoodModal = (food = null) => {
    if (food) {
      setEditingFood(food);
      setFoodName(food.name);
      setFoodDesc(food.description || '');
      setFoodPrice(food.price);
      setFoodCategory(food.category || '');
      setFoodImage(food.imageUrl || '');
      setFoodRestId(food.restaurantId);
      setFoodAvailable(food.available);
    } else {
      setEditingFood(null);
      setFoodName('');
      setFoodDesc('');
      setFoodPrice('');
      setFoodCategory('');
      setFoodImage('');
      setFoodRestId(restaurants[0]?.id || '');
      setFoodAvailable(true);
    }
    setFoodModalOpen(true);
  };

  const handleSaveFood = async (e) => {
    e.preventDefault();
    const data = {
      name: foodName,
      description: foodDesc,
      price: parseFloat(foodPrice),
      category: foodCategory,
      imageUrl: foodImage,
      restaurantId: parseInt(foodRestId),
      available: foodAvailable
    };

    try {
      if (editingFood) {
        await foodService.updateFoodItem(editingFood.id, data);
        showToast('Food item updated', 'success');
      } else {
        await foodService.createFoodItem(data);
        showToast('Food item created', 'success');
      }
      setFoodModalOpen(false);
      fetchDashboardData();
    } catch (err) {
      showToast('Failed to save food item', 'error');
    }
  };

  const handleDeleteFood = async (id) => {
    if (!window.confirm('Are you sure you want to delete this food item?')) return;
    try {
      await foodService.deleteFoodItem(id);
      showToast('Food item deleted', 'success');
      fetchDashboardData();
    } catch (err) {
      showToast('Failed to delete item', 'error');
    }
  };

  // User Handlers
  const handleToggleUserBlock = async (id) => {
    try {
      await adminService.toggleUserBlock(id);
      showToast('User status updated', 'success');
      fetchDashboardData();
    } catch (err) {
      showToast('Failed to update user block status', 'error');
    }
  };

  // Order Handlers
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await orderService.updateOrderStatus(orderId, newStatus);
      showToast('Order status updated', 'success');
      fetchDashboardData();
    } catch (err) {
      showToast('Failed to update status', 'error');
    }
  };

  if (loading && !analytics) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
        <p className="mt-4 text-slate-500 font-semibold">Loading Admin Dashboard...</p>
      </div>
    );
  }

  const COLORS = ['#f97316', '#3b82f6', '#10b981', '#f59e0b', '#ec4899'];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in">
      
      {/* Title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10 pb-6 border-b border-slate-100">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Admin Console</h1>
          <p className="text-slate-500 mt-1">HCL Hackathon Management Console</p>
        </div>
        
        {/* Navigation Tabs */}
        <div className="flex bg-slate-100 p-1.5 rounded-2xl gap-1.5 overflow-x-auto w-full md:w-auto scrollbar-hide">
          {[
            { id: 'analytics', label: 'Analytics' },
            { id: 'orders', label: 'Orders' },
            { id: 'restaurants', label: 'Restaurants' },
            { id: 'foods', label: 'Menu Items' },
            { id: 'users', label: 'Users' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-sm font-bold shrink-0 transition cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white text-orange-600 shadow-md shadow-slate-200/50'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Analytics Tab */}
      {activeTab === 'analytics' && analytics && (
        <div className="space-y-10">
          
          {/* Quick Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Total Revenue */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-5">
              <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center shrink-0">
                <DollarSign className="h-6 w-6" />
              </div>
              <div>
                <span className="text-slate-400 text-xs font-bold uppercase tracking-wider block">Revenue</span>
                <span className="text-2xl font-black text-slate-800 mt-0.5 block">
                  ${analytics.totalRevenue?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            {/* Total Orders */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-5">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center shrink-0">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <div>
                <span className="text-slate-400 text-xs font-bold uppercase tracking-wider block">Total Orders</span>
                <span className="text-2xl font-black text-slate-800 mt-0.5 block">
                  {analytics.totalOrders}
                </span>
              </div>
            </div>

            {/* Total Restaurants */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-5">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0">
                <Utensils className="h-6 w-6" />
              </div>
              <div>
                <span className="text-slate-400 text-xs font-bold uppercase tracking-wider block">Restaurants</span>
                <span className="text-2xl font-black text-slate-800 mt-0.5 block">
                  {analytics.totalRestaurants}
                </span>
              </div>
            </div>

            {/* Total Users */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-5">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-500 flex items-center justify-center shrink-0">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <span className="text-slate-400 text-xs font-bold uppercase tracking-wider block">Registered Users</span>
                <span className="text-2xl font-black text-slate-800 mt-0.5 block">
                  {analytics.totalUsers}
                </span>
              </div>
            </div>

          </div>

          {/* Charts Area */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Monthly Revenue Chart */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm lg:col-span-2">
              <h3 className="text-base font-extrabold text-slate-800 mb-6 uppercase tracking-wider">Revenue Performance</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={analytics.monthlyRevenue} margin={{ left: -10, right: 10, top: 10, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f97316" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} fontWeight={600} />
                    <YAxis stroke="#94a3b8" fontSize={11} fontWeight={600} />
                    <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }} />
                    <Area type="monotone" dataKey="revenue" stroke="#f97316" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Popular Foods */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm col-span-1 flex flex-col">
              <h3 className="text-base font-extrabold text-slate-800 mb-6 uppercase tracking-wider">Popular Dishes</h3>
              
              {analytics.popularFoods?.length === 0 ? (
                <div className="flex-grow flex items-center justify-center text-slate-400 font-semibold text-sm">No sales data yet</div>
              ) : (
                <div className="space-y-4 flex-grow flex flex-col justify-center">
                  {analytics.popularFoods?.map((item, idx) => (
                    <div key={item.name} className="flex items-center gap-3">
                      <div 
                        className="w-3.5 h-3.5 rounded-md shrink-0"
                        style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                      ></div>
                      <span className="text-sm font-bold text-slate-700 truncate max-w-[150px]">{item.name}</span>
                      <span className="text-slate-400 text-xs font-semibold ml-auto">{item.value} units sold</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Restaurant Analytics Chart */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm lg:col-span-3">
              <h3 className="text-base font-extrabold text-slate-800 mb-6 uppercase tracking-wider">Most Active Kitchens</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analytics.activeRestaurants} margin={{ left: -10, right: 10, top: 10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} fontWeight={600} />
                    <YAxis stroke="#94a3b8" fontSize={11} fontWeight={600} />
                    <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }} />
                    <Bar dataKey="orders" fill="#f97316" radius={[8, 8, 0, 0]}>
                      {analytics.activeRestaurants?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden animate-fade-in">
          <div className="p-6 border-b border-slate-50 flex justify-between items-center">
            <h3 className="font-extrabold text-slate-800 text-lg">Manage Customer Orders</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <th className="p-4 pl-6">Order ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Delivery Address</th>
                  <th className="p-4">Items Count</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Payment</th>
                  <th className="p-4 text-center">Status Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm font-semibold text-slate-700">
                {orders.map(order => (
                  <tr key={order.id} className="hover:bg-slate-50/30">
                    <td className="p-4 pl-6 font-extrabold text-slate-900">#{order.id}</td>
                    <td className="p-4">
                      <span className="block text-slate-800">{order.userName}</span>
                      <span className="block text-xs text-slate-400">{order.userEmail}</span>
                    </td>
                    <td className="p-4 max-w-xs truncate">{order.deliveryAddress}</td>
                    <td className="p-4">{order.orderItems.length} items</td>
                    <td className="p-4 text-orange-500 font-extrabold">${order.totalAmount.toFixed(2)}</td>
                    <td className="p-4">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        order.paymentStatus === 'PAID' || order.paymentStatus === 'COMPLETED'
                          ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                      }`}>
                        {order.paymentStatus}
                      </span>
                    </td>
                    <td className="p-4">
                      {order.orderStatus === 'CANCELLED' ? (
                        <span className="text-slate-400 font-bold text-xs flex justify-center">CANCELLED</span>
                      ) : order.orderStatus === 'DELIVERED' ? (
                        <span className="text-emerald-500 font-bold text-xs flex justify-center">DELIVERED</span>
                      ) : (
                        <div className="flex items-center justify-center gap-2">
                          <select
                            className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-xs font-bold focus:outline-none"
                            value={order.orderStatus}
                            onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                          >
                            <option value="PENDING">PENDING</option>
                            <option value="CONFIRMED">CONFIRMED</option>
                            <option value="PREPARING">PREPARING</option>
                            <option value="OUT_FOR_DELIVERY">OUT FOR DELIVERY</option>
                            <option value="DELIVERED">DELIVERED</option>
                          </select>
                          <button
                            onClick={() => handleUpdateOrderStatus(order.id, 'CANCELLED')}
                            className="p-1 hover:text-rose-600 text-slate-300 transition cursor-pointer"
                            title="Cancel Order"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Restaurants Tab */}
      {activeTab === 'restaurants' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-extrabold text-slate-800 text-lg">Restaurants Database</h3>
            <button
              onClick={() => handleOpenRestaurantModal(null)}
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-1.5 shadow-md shadow-orange-100 transition cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Add Restaurant</span>
            </button>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <th className="p-4 pl-6">ID</th>
                    <th className="p-4">Name</th>
                    <th className="p-4">Location</th>
                    <th className="p-4">Phone</th>
                    <th className="p-4">Rating</th>
                    <th className="p-4 text-center">Status</th>
                    <th className="p-4 text-right pr-6">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm font-semibold text-slate-700">
                  {restaurants.map(rest => (
                    <tr key={rest.id} className="hover:bg-slate-50/30">
                      <td className="p-4 pl-6 text-slate-400">#{rest.id}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img src={rest.imageUrl} alt="" className="w-10 h-10 rounded-lg object-cover bg-slate-100" />
                          <span className="font-bold text-slate-850">{rest.restaurantName}</span>
                        </div>
                      </td>
                      <td className="p-4">{rest.location}</td>
                      <td className="p-4">{rest.contactNumber}</td>
                      <td className="p-4 font-bold text-slate-800">{rest.rating?.toFixed(1) || '4.0'}</td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => handleToggleRestaurantStatus(rest.id, rest.active)}
                          className={`px-3 py-1 rounded-full text-xs font-bold transition cursor-pointer ${
                            rest.active 
                              ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                              : 'bg-rose-50 text-rose-600 border border-rose-100'
                          }`}
                        >
                          {rest.active ? 'Active' : 'Inactive'}
                        </button>
                      </td>
                      <td className="p-4 text-right pr-6 space-x-2">
                        <button
                          onClick={() => handleOpenRestaurantModal(rest)}
                          className="p-2 text-slate-400 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition cursor-pointer"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteRestaurant(rest.id)}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Food Items Tab */}
      {activeTab === 'foods' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-extrabold text-slate-800 text-lg">Food Item Catalog</h3>
            <button
              onClick={() => handleOpenFoodModal(null)}
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-1.5 shadow-md shadow-orange-100 transition cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Add Food Item</span>
            </button>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <th className="p-4 pl-6">ID</th>
                    <th className="p-4">Name</th>
                    <th className="p-4">Restaurant</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price</th>
                    <th className="p-4 text-center">Availability</th>
                    <th className="p-4 text-right pr-6">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm font-semibold text-slate-700">
                  {foods.map(food => (
                    <tr key={food.id} className="hover:bg-slate-50/30">
                      <td className="p-4 pl-6 text-slate-400">#{food.id}</td>
                      <td className="p-4 font-bold text-slate-850">{food.name}</td>
                      <td className="p-4">{food.restaurantName}</td>
                      <td className="p-4">
                        <span className="bg-slate-100 text-slate-600 text-xs font-bold px-2.5 py-1 rounded-lg">
                          {food.category}
                        </span>
                      </td>
                      <td className="p-4 text-orange-500 font-extrabold">${food.price.toFixed(2)}</td>
                      <td className="p-4 text-center">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                          food.available 
                            ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                            : 'bg-rose-50 text-rose-600 border-rose-100'
                        }`}>
                          {food.available ? 'In Stock' : 'Out of Stock'}
                        </span>
                      </td>
                      <td className="p-4 text-right pr-6 space-x-2">
                        <button
                          onClick={() => handleOpenFoodModal(food)}
                          className="p-2 text-slate-400 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition cursor-pointer"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteFood(food.id)}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden animate-fade-in">
          <div className="p-6 border-b border-slate-50">
            <h3 className="font-extrabold text-slate-800 text-lg">System Users</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <th className="p-4 pl-6">User ID</th>
                  <th className="p-4">Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Role</th>
                  <th className="p-4 text-center">Status Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm font-semibold text-slate-700">
                {users.map(u => (
                  <tr key={u.id} className="hover:bg-slate-50/30">
                    <td className="p-4 pl-6 text-slate-400">#{u.id}</td>
                    <td className="p-4 font-bold text-slate-900">{u.name}</td>
                    <td className="p-4">{u.email}</td>
                    <td className="p-4">{u.phone || 'N/A'}</td>
                    <td className="p-4">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                        u.role === 'ADMIN' ? 'bg-orange-50 text-orange-600 border border-orange-100' : 'bg-slate-50 text-slate-500 border border-slate-150'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      {u.role === 'ADMIN' ? (
                        <span className="text-slate-300 text-xs select-none">Protected</span>
                      ) : (
                        <button
                          onClick={() => handleToggleUserBlock(u.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 mx-auto transition cursor-pointer ${
                            u.active 
                              ? 'bg-rose-50 text-rose-600 border border-rose-100 hover:bg-rose-100' 
                              : 'bg-emerald-50 text-emerald-600 border border-emerald-100 hover:bg-emerald-100'
                          }`}
                        >
                          {u.active ? (
                            <>
                              <UserX className="h-3.5 w-3.5" />
                              <span>Block User</span>
                            </>
                          ) : (
                            <>
                              <UserCheck className="h-3.5 w-3.5" />
                              <span>Unblock</span>
                            </>
                          )}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Restaurant Form Modal */}
      {restaurantModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg p-6 shadow-2xl animate-fade-in overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-6 pb-2 border-b border-slate-50">
              <h3 className="font-extrabold text-slate-800 text-lg">
                {editingRestaurant ? 'Edit Restaurant Details' : 'Register New Restaurant'}
              </h3>
              <button onClick={() => setRestaurantModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <form onSubmit={handleSaveRestaurant} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Restaurant Name</label>
                <input
                  type="text" required
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-orange-500 rounded-xl focus:outline-none font-semibold text-sm"
                  value={restaurantName}
                  onChange={(e) => setRestaurantName(e.target.value)}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Description</label>
                <input
                  type="text" required
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-orange-500 rounded-xl focus:outline-none font-semibold text-sm"
                  value={restaurantDesc}
                  onChange={(e) => setRestaurantDesc(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Location Area</label>
                  <input
                    type="text" required
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-orange-500 rounded-xl focus:outline-none font-semibold text-sm"
                    value={restaurantLoc}
                    onChange={(e) => setRestaurantLoc(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Contact Number</label>
                  <input
                    type="text" required
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-orange-500 rounded-xl focus:outline-none font-semibold text-sm"
                    value={restaurantPhone}
                    onChange={(e) => setRestaurantPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Full Address</label>
                <input
                  type="text" required
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-orange-500 rounded-xl focus:outline-none font-semibold text-sm"
                  value={restaurantAddr}
                  onChange={(e) => setRestaurantAddr(e.target.value)}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Banner Image URL</label>
                <input
                  type="text" required
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-orange-500 rounded-xl focus:outline-none font-semibold text-sm"
                  value={restaurantImage}
                  onChange={(e) => setRestaurantImage(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="w-full mt-4 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl shadow-md transition cursor-pointer"
              >
                Save Restaurant
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Food Form Modal */}
      {foodModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg p-6 shadow-2xl animate-fade-in overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-6 pb-2 border-b border-slate-50">
              <h3 className="font-extrabold text-slate-800 text-lg">
                {editingFood ? 'Edit Menu Item' : 'Add Food to Menu'}
              </h3>
              <button onClick={() => setFoodModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <form onSubmit={handleSaveFood} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Food Name</label>
                  <input
                    type="text" required
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-orange-500 rounded-xl focus:outline-none font-semibold text-sm"
                    value={foodName}
                    onChange={(e) => setFoodName(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Price ($)</label>
                  <input
                    type="number" step="0.01" required
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-orange-500 rounded-xl focus:outline-none font-semibold text-sm"
                    value={foodPrice}
                    onChange={(e) => setFoodPrice(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Description</label>
                <input
                  type="text" required
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-orange-500 rounded-xl focus:outline-none font-semibold text-sm"
                  value={foodDesc}
                  onChange={(e) => setFoodDesc(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Category</label>
                  <input
                    type="text" required
                    placeholder="e.g. Pizza, Burger, Sushi"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-orange-500 rounded-xl focus:outline-none font-semibold text-sm"
                    value={foodCategory}
                    onChange={(e) => setFoodCategory(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Kitchen / Restaurant</label>
                  <select
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 focus:border-orange-500 rounded-xl focus:outline-none font-semibold text-sm h-[42px]"
                    value={foodRestId}
                    onChange={(e) => setFoodRestId(e.target.value)}
                  >
                    {restaurants.map(r => (
                      <option key={r.id} value={r.id}>{r.restaurantName}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Image URL</label>
                <input
                  type="text" required
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-orange-500 rounded-xl focus:outline-none font-semibold text-sm"
                  value={foodImage}
                  onChange={(e) => setFoodImage(e.target.value)}
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="food_avail"
                  className="w-4 h-4 text-orange-500 focus:ring-orange-400 border-slate-300 rounded"
                  checked={foodAvailable}
                  onChange={(e) => setFoodAvailable(e.target.checked)}
                />
                <label htmlFor="food_avail" className="text-sm font-bold text-slate-600 select-none cursor-pointer">
                  Item is In Stock / Available
                </label>
              </div>

              <button
                type="submit"
                className="w-full mt-4 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl shadow-md transition cursor-pointer"
              >
                Save Menu Item
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
