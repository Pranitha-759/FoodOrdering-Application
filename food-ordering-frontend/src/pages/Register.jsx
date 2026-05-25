import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, Phone, MapPin, UserPlus, ArrowRight } from 'lucide-react';

const Register = () => {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [role, setRole] = useState('USER');
  const [formErrors, setFormErrors] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormErrors('');

    if (password.length < 6) {
      setFormErrors('Password must be at least 6 characters long.');
      return;
    }

    const res = await register(name, email, password, phone, address, role);
    if (res.success) {
      if (res.role === 'ADMIN') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } else {
      setFormErrors(res.error);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl border border-slate-100 animate-fade-in">
        
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">Create Account</h2>
          <p className="text-slate-500 mt-2">Get started and order fresh meals</p>
        </div>

        {formErrors && (
          <div className="bg-rose-50 border border-rose-200 text-rose-600 px-4 py-3 rounded-xl text-sm font-medium mb-6 animate-pulse">
            {formErrors}
          </div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          
          <div className="space-y-1">
            <label className="text-slate-600 font-medium text-sm">Full Name</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                <User className="h-5 w-5" />
              </span>
              <input
                type="text"
                required
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-orange-500 rounded-xl focus:outline-none transition font-medium"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-slate-600 font-medium text-sm">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                <Mail className="h-5 w-5" />
              </span>
              <input
                type="email"
                required
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-orange-500 rounded-xl focus:outline-none transition font-medium"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-slate-600 font-medium text-sm">Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                <Lock className="h-5 w-5" />
              </span>
              <input
                type="password"
                required
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-orange-500 rounded-xl focus:outline-none transition font-medium"
                placeholder="•••••••• (Min 6 chars)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-slate-600 font-medium text-sm">Phone Number</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                  <Phone className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  required
                  className="w-full pl-10 pr-3 py-3 bg-slate-50 border border-slate-200 focus:border-orange-500 rounded-xl focus:outline-none transition font-medium text-sm"
                  placeholder="555-0199"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-slate-600 font-medium text-sm">Account Type</label>
              <select
                className="w-full px-3 py-3 bg-slate-50 border border-slate-200 focus:border-orange-500 rounded-xl focus:outline-none transition font-medium text-sm h-[46px]"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="USER">Customer</option>
                <option value="ADMIN">Administrator</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-slate-600 font-medium text-sm">Delivery Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                <MapPin className="h-5 w-5" />
              </span>
              <input
                type="text"
                required
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-orange-500 rounded-xl focus:outline-none transition font-medium"
                placeholder="Street address, City, ZIP"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-2 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-orange-100 flex items-center justify-center gap-2 transition duration-150 cursor-pointer"
          >
            <UserPlus className="h-5 w-5" />
            <span>Register Account</span>
          </button>

        </form>

        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <p className="text-slate-500 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-orange-500 hover:text-orange-600 font-bold inline-flex items-center gap-0.5 group">
              <span>Sign in here</span>
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition duration-150" />
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Register;
