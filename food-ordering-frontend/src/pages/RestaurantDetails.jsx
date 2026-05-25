import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { restaurantService } from '../services/restaurantService';
import { foodService } from '../services/foodService';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Star, MapPin, Phone, Clock, Plus, Minus, ShieldAlert } from 'lucide-react';

const RestaurantDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  
  const [restaurant, setRestaurant] = useState(null);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [quantities, setQuantities] = useState({});

  const fetchData = async () => {
    setLoading(true);
    try {
      const restData = await restaurantService.getRestaurantById(id);
      setRestaurant(restData);
      
      const foodData = await foodService.getFoods(id);
      setFoods(foodData);
    } catch (err) {
      console.error("Failed to fetch restaurant menu details", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const incrementQty = (foodId) => {
    setQuantities(prev => ({
      ...prev,
      [foodId]: (prev[foodId] || 1) + 1
    }));
  };

  const decrementQty = (foodId) => {
    setQuantities(prev => ({
      ...prev,
      [foodId]: Math.max(1, (prev[foodId] || 1) - 1)
    }));
  };

  const handleAddToCart = (foodId) => {
    const qty = quantities[foodId] || 1;
    addToCart(foodId, qty);
    // Reset quantity after adding
    setQuantities(prev => ({ ...prev, [foodId]: 1 }));
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12 animate-pulse">
        <div className="bg-slate-200 h-64 rounded-3xl mb-8"></div>
        <div className="h-8 bg-slate-200 rounded w-1/3 mb-4"></div>
        <div className="h-4 bg-slate-200 rounded w-2/3 mb-12"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[1, 2, 3, 4].map(n => (
            <div key={n} className="flex gap-4 p-4 border border-slate-100 rounded-2xl">
              <div className="bg-slate-200 h-24 w-24 rounded-xl shrink-0"></div>
              <div className="flex-grow space-y-3">
                <div className="h-5 bg-slate-200 rounded w-2/3"></div>
                <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                <div className="h-4 bg-slate-200 rounded w-1/4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="text-center py-20 max-w-md mx-auto">
        <h3 className="text-2xl font-bold text-slate-800">Restaurant Not Found</h3>
        <p className="text-slate-500 mt-2">The restaurant you are looking for does not exist or has been removed.</p>
      </div>
    );
  }

  // Categories list
  const categories = ['All', ...new Set(foods.map(item => item.category))];

  // Filtered food items
  const filteredFoods = selectedCategory === 'All' 
    ? foods 
    : foods.filter(item => item.category === selectedCategory);

  return (
    <div className="animate-fade-in pb-20">
      {/* Restaurant Header */}
      <div className="relative bg-slate-900 text-white overflow-hidden md:rounded-b-[40px] mb-10 shadow-lg">
        <div className="absolute inset-0 opacity-30 bg-cover bg-center" style={{ backgroundImage: `url(${restaurant.imageUrl})` }}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-transparent"></div>
        <div className="relative max-w-6xl mx-auto px-4 py-16 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          
          <div className="space-y-4">
            <span className="bg-orange-500 text-white font-extrabold text-xs px-3 py-1 rounded-full uppercase tracking-wider">
              {restaurant.active ? 'Open Now' : 'Closed'}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-2 leading-none">
              {restaurant.restaurantName}
            </h1>
            <p className="text-slate-300 max-w-xl text-sm sm:text-base">
              {restaurant.description}
            </p>
            
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm text-slate-300 font-medium">
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4 text-orange-500" />
                <span>{restaurant.address}</span>
              </div>
              <div className="flex items-center gap-1">
                <Phone className="h-4 w-4 text-orange-500" />
                <span>{restaurant.contactNumber}</span>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl flex items-center gap-6 shadow-xl border border-white/10 self-start md:self-end">
            <div className="text-center pr-6 border-r border-white/10">
              <div className="flex items-center justify-center gap-1 text-amber-400 font-bold text-xl">
                <Star className="h-5 w-5 fill-amber-400" />
                <span>{restaurant.rating?.toFixed(1) || '4.0'}</span>
              </div>
              <span className="text-slate-400 text-xs mt-1 block">Rating</span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-emerald-400 font-bold text-xl">
                <Clock className="h-5 w-5" />
                <span>25-35</span>
              </div>
              <span className="text-slate-400 text-xs mt-1 block">Min Delivery</span>
            </div>
          </div>

        </div>
      </div>

      {/* Menu & Catalog */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Category Filter Chips */}
        <div className="flex overflow-x-auto gap-3 pb-6 scrollbar-hide border-b border-slate-100 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-full font-bold text-sm shrink-0 transition cursor-pointer ${
                selectedCategory === category
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-100'
                  : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Items List */}
        {filteredFoods.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 max-w-md mx-auto">
            <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-400 mb-4">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-slate-800">No Items Available</h3>
            <p className="text-slate-500 text-sm mt-1">There are no food items listed in this category right now.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredFoods.map((food) => {
              const qty = quantities[food.id] || 1;
              return (
                <div 
                  key={food.id} 
                  className={`bg-white p-5 rounded-3xl border border-slate-100 hover:border-orange-100 transition shadow-sm hover:shadow-md flex flex-col sm:flex-row gap-5 ${
                    !food.available ? 'opacity-70' : ''
                  }`}
                >
                  {/* Food Image */}
                  <div className="relative w-full sm:w-32 h-32 rounded-2xl overflow-hidden shrink-0 bg-slate-100">
                    <img 
                      src={food.imageUrl || 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=300&q=80'} 
                      alt={food.name} 
                      className="w-full h-full object-cover"
                    />
                    {!food.available && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white font-bold text-xs">
                        Out of Stock
                      </div>
                    )}
                  </div>

                  {/* Food Metadata */}
                  <div className="flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-4">
                        <h3 className="text-lg font-bold text-slate-800">{food.name}</h3>
                        <span className="text-lg font-extrabold text-orange-500">${food.price.toFixed(2)}</span>
                      </div>
                      <p className="text-slate-500 text-sm mt-1 line-clamp-2">
                        {food.description}
                      </p>
                    </div>

                    {/* Cart Controls */}
                    {food.available && (
                      <div className="flex items-center justify-between gap-4 mt-6 pt-3 border-t border-slate-50">
                        <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                          <button
                            onClick={() => decrementQty(food.id)}
                            className="p-2 hover:bg-slate-100 text-slate-500 cursor-pointer"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-8 text-center font-bold text-slate-800 text-sm">{qty}</span>
                          <button
                            onClick={() => incrementQty(food.id)}
                            className="p-2 hover:bg-slate-100 text-slate-500 cursor-pointer"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>

                        <button
                          onClick={() => handleAddToCart(food.id)}
                          className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-5 py-2.5 rounded-xl flex items-center gap-1.5 transition cursor-pointer shadow-md shadow-orange-100"
                        >
                          Add to Cart
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};

export default RestaurantDetails;
