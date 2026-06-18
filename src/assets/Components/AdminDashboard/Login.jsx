import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setAdminAuth } from '../../../store/slices/authSlice';
import {
  Mail,
  Lock,
  Loader2,
  ArrowRight,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 
  (window.location.hostname === "localhost" ? "http://localhost:5000" : `${window.location.protocol}//${window.location.hostname}:5000`);

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [formData, setFormData] = useState({ email: '', password: '' });

  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAuthError('');

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        dispatch(setAdminAuth({ token: data.token, user: data.user }));
        if (data.user.role === 'superadmin') {
          navigate('/superadmin');
        } else {
          navigate('/admin/dashboard');
        }
      } else {
        setAuthError(data.message || 'Invalid credentials. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setAuthError('Backend connection failed! Make sure your server is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden font-sans select-none">
      {/* Background Glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#00bcd4]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#00bcd4]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] shadow-2xl p-8">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-[#00bcd4] text-white p-3 rounded-2xl shadow-lg shadow-[#00bcd4]/30">
            <ShieldCheck size={28} />
          </div>
        </div>

        <h2 className="text-2xl font-black text-white mb-1 uppercase tracking-tight text-center">
          WANDERON CONTROL
        </h2>
        <p className="text-gray-400 text-xs text-center mb-8">
          Authorized administrative personnel only.
        </p>

        {authError && (
          <div className="mb-5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <span className="text-xs font-semibold">{authError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div className="flex items-center border border-white/10 rounded-2xl px-4 py-3.5 bg-white/5 focus-within:border-[#00bcd4] focus-within:ring-2 focus-within:ring-[#00bcd4]/20 transition-all">
            <Mail className="text-gray-400 mr-3 flex-shrink-0" size={18} />
            <input
              type="email"
              placeholder="Admin Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-transparent outline-none font-semibold text-white placeholder-gray-500 text-sm"
              required
            />
          </div>

          {/* Password */}
          <div className="flex items-center border border-white/10 rounded-2xl px-4 py-3.5 bg-white/5 focus-within:border-[#00bcd4] focus-within:ring-2 focus-within:ring-[#00bcd4]/20 transition-all">
            <Lock className="text-gray-400 mr-3 flex-shrink-0" size={18} />
            <input
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full bg-transparent outline-none font-semibold text-white placeholder-gray-500 text-sm"
              required
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#00bcd4] hover:bg-[#00acc1] text-white font-black py-4 rounded-2xl shadow-xl flex items-center justify-center gap-2 mt-2 transition-all active:scale-[0.98] disabled:opacity-70 cursor-pointer text-sm tracking-wider"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <>
                AUTHORIZE ACCESS
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        {/* Link to Signup */}
        <p className="text-center text-gray-500 text-xs mt-6">
          Don't have an admin account?{' '}
          <Link to="/admin/signup" className="text-[#00bcd4] font-bold hover:underline">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
