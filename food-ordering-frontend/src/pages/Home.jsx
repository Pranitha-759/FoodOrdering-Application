import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { restaurantService } from '../services/restaurantService';
import { Search, MapPin, Star, Phone, ShieldAlert } from 'lucide-react';

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchRestaurants = async (query = '') => {
    setLoading(true);
    try {
      const data = await restaurantService.getRestaurants(query);
      // Filter active restaurants for customers
      setRestaurants(data.filter(r => r.active));
    } catch (err) {
      console.error("Failed to load restaurants", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchRestaurants(searchQuery);
  };

  return (
    <div className="animate-fade-in pb-16">
      {/* Hero Section */}
      <div className="relative bg-slate-900 overflow-hidden mb-12">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=1600&q=80')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/90 to-amber-500/80"></div>
        <div className="relative max-w-5xl mx-auto px-4 py-24 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6">
            Delicious meals delivered to your door.
          </h1>
          <p className="text-lg sm:text-xl text-orange-50 max-w-2xl mx-auto mb-10">
            Browse the best local culinary hotspots, search menu items, and place secure online orders in seconds.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="max-w-xl mx-auto flex shadow-2xl rounded-2xl overflow-hidden bg-white p-1.5">
            <div className="flex items-center flex-grow px-3 text-slate-400">
              <Search className="h-5 w-5" />
              <input
                type="text"
                placeholder="Search restaurants, cuisines, locations..."
                className="w-full py-3 px-3 text-slate-800 focus:outline-none placeholder-slate-400 font-medium"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-xl transition duration-150 cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">Popular Restaurants</h2>
            <p className="text-slate-500 mt-1">Order food from your favorite spots</p>
          </div>
          <span className="text-slate-500 font-semibold text-sm bg-slate-100 px-3 py-1.5 rounded-full">
            {restaurants.length} Active Kitchens
          </span>
        </div>

        {/* Restaurant Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white rounded-2xl overflow-hidden shadow-md animate-pulse border border-slate-100">
                <div className="bg-slate-200 h-48 w-full"></div>
                <div className="p-6 space-y-4">
                  <div className="h-6 bg-slate-200 rounded w-2/3"></div>
                  <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                  <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : restaurants.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-slate-100 max-w-xl mx-auto">
            <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto text-orange-500 mb-4">
              <ShieldAlert className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-1">No Restaurants Found</h3>
            <p className="text-slate-500">We couldn't find any restaurants matching your query.</p>
            <button
              onClick={() => { setSearchQuery(''); fetchRestaurants(); }}
              className="mt-6 text-orange-500 hover:text-orange-600 font-semibold"
            >
              Clear Search & Show All
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {restaurants.map((restaurant) => (
              <Link
                key={restaurant.id}
                to={`/restaurant/${restaurant.id}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-slate-100 hover:border-orange-200/50 transition duration-300 flex flex-col h-full"
              >
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={restaurant.imageUrl || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&q=80'}
                    alt={restaurant.restaurantName}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-2.5 py-1 rounded-lg flex items-center gap-1 font-bold text-xs shadow-md text-slate-800">
                    <Star className="h-3.5 w-3.5 fill-amber-400 stroke-amber-400" />
                    <span>{restaurant.rating?.toFixed(1) || '4.0'}</span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-slate-800 group-hover:text-orange-500 transition duration-150">
                    {restaurant.restaurantName}
                  </h3>
                  <p className="text-slate-500 text-sm mt-2 flex-grow">
                    {restaurant.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-slate-50 space-y-2">
                    <div className="flex items-center gap-2 text-slate-600 text-sm">
                      <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
                      <span>{restaurant.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600 text-sm">
                      <Phone className="h-4 w-4 shrink-0 text-slate-400" />
                      <span>{restaurant.contactNumber}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
