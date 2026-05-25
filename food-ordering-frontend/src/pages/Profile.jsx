import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Phone, MapPin, BadgeCheck, ShieldAlert } from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 text-center bg-white rounded-3xl border border-slate-100 shadow-md">
        <h2 className="text-xl font-bold text-slate-800 mb-2">Not Signed In</h2>
        <p className="text-slate-500">Please sign in to view your profile.</p>
      </div>
    );
  }

  const createdDate = user.createdAt 
    ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    : 'N/A';

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">My Profile</h1>
        <p className="text-slate-500 mt-1">Manage your account information and preferences</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        
        {/* Banner */}
        <div className="h-32 bg-gradient-to-r from-orange-500 to-amber-400"></div>

        {/* User Card */}
        <div className="px-8 pb-8 relative">
          
          {/* Avatar */}
          <div className="absolute -top-12 left-8 w-24 h-24 bg-white rounded-3xl shadow-md border-4 border-white flex items-center justify-center text-orange-500 font-extrabold text-4xl uppercase select-none">
            {user.name?.charAt(0) || 'U'}
          </div>

          <div className="pt-16 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-800 flex items-center gap-1.5">
                <span>{user.name}</span>
                {user.role === 'ADMIN' ? (
                  <span className="bg-orange-50 text-orange-600 border border-orange-100 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
                    Admin
                  </span>
                ) : (
                  <span className="bg-slate-50 text-slate-600 border border-slate-100 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
                    Customer
                  </span>
                )}
              </h2>
              <p className="text-slate-400 text-sm mt-1">Member since {createdDate}</p>
            </div>
          </div>

          {/* Details list */}
          <div className="mt-8 border-t border-slate-50 pt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="space-y-1.5">
              <span className="text-slate-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                <Mail className="h-3.5 w-3.5 text-orange-500" />
                <span>Email Address</span>
              </span>
              <p className="text-slate-700 font-semibold text-sm">{user.email}</p>
            </div>

            <div className="space-y-1.5">
              <span className="text-slate-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                <Phone className="h-3.5 w-3.5 text-orange-500" />
                <span>Phone Number</span>
              </span>
              <p className="text-slate-700 font-semibold text-sm">{user.phone || 'Not Provided'}</p>
            </div>

            <div className="col-span-1 md:col-span-2 space-y-1.5">
              <span className="text-slate-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-orange-500" />
                <span>Delivery Address</span>
              </span>
              <p className="text-slate-700 font-semibold text-sm leading-relaxed">
                {user.address || 'No address set. Add one during checkout.'}
              </p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;
