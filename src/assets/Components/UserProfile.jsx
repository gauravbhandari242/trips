import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User, Mail, Calendar, MapPin, Clock, Edit, LogOut, Shield,
  Loader2, ChevronRight, Check, X, Eye, EyeOff, Lock, Package,
  CreditCard, AlertCircle, CheckCircle2, XCircle, Mountain
} from 'lucide-react';
import toast from 'react-hot-toast';

const API_URL = import.meta.env.VITE_API_URL || 
  (window.location.hostname === "localhost" ? "http://localhost:5000" : `${window.location.protocol}//${window.location.hostname}:5000`);

const UserProfile = () => {
  const navigate = useNavigate();
  const [token] = useState(localStorage.getItem('userToken') || '');
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  const [activeTab, setActiveTab] = useState('profile');
  const [bookings, setBookings] = useState([]);
  const [fetchingBookings, setFetchingBookings] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: '', email: '' });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [showPasswords, setShowPasswords] = useState({ current: false, new: false, confirm: false });
  const [changingPassword, setChangingPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!token || !user) navigate('/');
  }, [token, user, navigate]);

  const fetchProfile = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/api/profile/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setUser(data.data);
        localStorage.setItem('currentUser', JSON.stringify(data.data));
      }
    } catch (e) { console.error('Profile fetch failed', e); }
  }, [token]);

  const fetchBookings = useCallback(async () => {
    setFetchingBookings(true);
    try {
      const res = await fetch(`${API_URL}/api/profile/my-bookings`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) setBookings(data.data);
    } catch (e) { console.error('Bookings fetch failed', e); }
    finally { setFetchingBookings(false); }
  }, [token]);

  useEffect(() => {
    if (token) {
      fetchProfile();
      fetchBookings();
    }
  }, [token, fetchProfile, fetchBookings]);

  const handleEditProfile = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/api/profile/me`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: editForm.name, email: editForm.email })
      });
      const data = await res.json();
      if (data.success) {
        setUser(data.data);
        localStorage.setItem('currentUser', JSON.stringify(data.data));
        setIsEditing(false);
        toast.success('✅ Profile updated!');
      } else toast.error(data.message || 'Update failed');
    } catch { toast.error('Server error'); }
    finally { setSubmitting(false); }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      return toast.error('Passwords do not match');
    }
    if (passwordForm.newPassword.length < 6) {
      return toast.error('Password must be at least 6 characters');
    }
    setSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/api/profile/me`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword
        })
      });
      const data = await res.json();
      if (data.success) {
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
        setChangingPassword(false);
        toast.success('🔐 Password changed!');
      } else toast.error(data.message || 'Failed');
    } catch { toast.error('Server error'); }
    finally { setSubmitting(false); }
  };

  const handleLogout = () => {
    localStorage.removeItem('userToken');
    localStorage.removeItem('currentUser');
    toast.success('Logged out');
    navigate('/');
    window.location.reload();
  };

  const statusCfg = {
    Paid: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20', icon: <CheckCircle2 size={12} /> },
    Pending: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20', icon: <Clock size={12} /> },
    Failed: { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/20', icon: <XCircle size={12} /> },
  };

  if (!token || !user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white font-sans pt-4 pb-20">
      {/* Hero Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-purple-500/5" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 relative">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {/* Avatar */}
            <div className="relative group">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center text-3xl font-black text-white shadow-2xl shadow-cyan-500/30 group-hover:shadow-cyan-500/50 transition-all duration-300 group-hover:scale-105">
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 border-3 border-slate-950 rounded-lg flex items-center justify-center">
                <Check size={10} className="text-white" />
              </div>
            </div>
            {/* Info */}
            <div className="text-center sm:text-left flex-1">
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight">{user?.name}</h1>
              <p className="text-slate-400 text-sm mt-1 flex items-center justify-center sm:justify-start gap-2">
                <Mail size={13} /> {user?.email}
              </p>
              <div className="flex items-center justify-center sm:justify-start gap-3 mt-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <Shield size={10} /> {user?.role?.toUpperCase()}
                </span>
                <span className="text-[10px] text-slate-500">
                  Joined {new Date(user?.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
              </div>
            </div>
            {/* Logout */}
            <button onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold hover:bg-red-500/20 transition cursor-pointer">
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex gap-1 bg-slate-900/50 p-1.5 rounded-2xl border border-slate-800/50 mb-8">
          {[
            { id: 'profile', label: 'My Profile', icon: <User size={15} /> },
            { id: 'bookings', label: 'My Bookings', icon: <Package size={15} />, badge: bookings.length },
          ].map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/20 shadow-lg shadow-cyan-500/5'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}>
              {tab.icon} {tab.label}
              {tab.badge > 0 && (
                <span className="bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded-full text-[9px] font-black">{tab.badge}</span>
              )}
            </button>
          ))}
        </div>

        {/* ════════ PROFILE TAB ════════ */}
        {activeTab === 'profile' && (
          <div className="space-y-6">
            {/* Profile Card */}
            <div className="bg-slate-900/60 border border-slate-800/60 rounded-3xl p-6 sm:p-8 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-black flex items-center gap-2">
                  <User size={18} className="text-cyan-400" /> Account Details
                </h2>
                {!isEditing && (
                  <button onClick={() => { setEditForm({ name: user.name, email: user.email }); setIsEditing(true); }}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold hover:bg-cyan-500/20 transition cursor-pointer">
                    <Edit size={12} /> Edit Profile
                  </button>
                )}
              </div>

              {isEditing ? (
                <form onSubmit={handleEditProfile} className="space-y-4">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Full Name</label>
                    <input type="text" value={editForm.name} onChange={e => setEditForm(p => ({...p, name: e.target.value}))}
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-cyan-500 transition" required />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Email Address</label>
                    <input type="email" value={editForm.email} onChange={e => setEditForm(p => ({...p, email: e.target.value}))}
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-cyan-500 transition" required />
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button type="submit" disabled={submitting}
                      className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white py-3 rounded-xl font-bold text-sm transition disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2">
                      {submitting ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />} Save Changes
                    </button>
                    <button type="button" onClick={() => setIsEditing(false)}
                      className="px-6 py-3 rounded-xl bg-slate-800 text-slate-400 font-bold text-sm hover:bg-slate-700 transition cursor-pointer">
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="grid gap-4">
                  <div className="flex items-center gap-4 p-4 bg-slate-800/30 rounded-2xl border border-slate-800/40">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                      <User size={16} className="text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Full Name</p>
                      <p className="text-white font-bold text-sm">{user?.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-slate-800/30 rounded-2xl border border-slate-800/40">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                      <Mail size={16} className="text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Email Address</p>
                      <p className="text-white font-bold text-sm">{user?.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-slate-800/30 rounded-2xl border border-slate-800/40">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                      <Calendar size={16} className="text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Member Since</p>
                      <p className="text-white font-bold text-sm">{new Date(user?.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Change Password Section */}
            <div className="bg-slate-900/60 border border-slate-800/60 rounded-3xl p-6 sm:p-8 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-black flex items-center gap-2">
                  <Lock size={18} className="text-amber-400" /> Security
                </h2>
                {!changingPassword && (
                  <button onClick={() => setChangingPassword(true)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold hover:bg-amber-500/20 transition cursor-pointer">
                    <Lock size={12} /> Change Password
                  </button>
                )}
              </div>
              
              {changingPassword ? (
                <form onSubmit={handleChangePassword} className="space-y-4">
                  {['currentPassword', 'newPassword', 'confirmPassword'].map((field, i) => (
                    <div key={field} className="relative">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">
                        {['Current Password', 'New Password', 'Confirm New Password'][i]}
                      </label>
                      <div className="relative">
                        <input
                          type={showPasswords[['current', 'new', 'confirm'][i]] ? 'text' : 'password'}
                          value={passwordForm[field]}
                          onChange={e => setPasswordForm(p => ({...p, [field]: e.target.value}))}
                          className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 pr-12 text-white text-sm outline-none focus:border-amber-500 transition"
                          required minLength={field !== 'currentPassword' ? 6 : undefined}
                        />
                        <button type="button"
                          onClick={() => setShowPasswords(p => ({...p, [['current', 'new', 'confirm'][i]]: !p[['current', 'new', 'confirm'][i]]}))}
                          className="absolute right-3 top-3 text-slate-500 hover:text-white transition cursor-pointer">
                          {showPasswords[['current', 'new', 'confirm'][i]] ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>
                  ))}
                  <div className="flex gap-3 pt-2">
                    <button type="submit" disabled={submitting}
                      className="flex-1 bg-amber-500 hover:bg-amber-600 text-white py-3 rounded-xl font-bold text-sm transition disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2">
                      {submitting ? <Loader2 size={14} className="animate-spin" /> : <Lock size={14} />} Update Password
                    </button>
                    <button type="button" onClick={() => { setChangingPassword(false); setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' }); }}
                      className="px-6 py-3 rounded-xl bg-slate-800 text-slate-400 font-bold text-sm hover:bg-slate-700 transition cursor-pointer">
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <p className="text-slate-500 text-sm">Your password was last updated when you changed it. Click "Change Password" to update it.</p>
              )}
            </div>
          </div>
        )}

        {/* ════════ BOOKINGS TAB ════════ */}
        {activeTab === 'bookings' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-black flex items-center gap-2">
                <Package size={18} className="text-cyan-400" /> Booking History
              </h2>
              <span className="text-[10px] text-slate-500 font-bold">{bookings.length} bookings</span>
            </div>

            {fetchingBookings ? (
              <div className="text-center py-20">
                <Loader2 className="animate-spin text-cyan-400 w-10 h-10 mx-auto mb-4" />
                <p className="text-slate-400 text-sm">Loading your bookings...</p>
              </div>
            ) : bookings.length === 0 ? (
              <div className="text-center py-20 bg-slate-900/40 border border-slate-800/40 rounded-3xl">
                <Package className="w-16 h-16 text-slate-700 mx-auto mb-4" />
                <h3 className="text-xl font-black text-slate-400">No Bookings Yet</h3>
                <p className="text-slate-500 text-sm mt-2">Start exploring and book your dream trip!</p>
                <button onClick={() => navigate('/tripsPage')}
                  className="mt-6 bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-xl font-bold text-sm transition cursor-pointer inline-flex items-center gap-2">
                  <Mountain size={14} /> Explore Trips
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.map(booking => {
                  const cfg = statusCfg[booking.paymentStatus] || statusCfg.Pending;
                  return (
                    <div key={booking._id} className="bg-slate-900/60 border border-slate-800/50 rounded-2xl p-5 hover:border-slate-700/60 transition-all group">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-cyan-500/5 flex items-center justify-center flex-shrink-0 group-hover:from-cyan-500/30 transition-all">
                            <MapPin size={18} className="text-cyan-400" />
                          </div>
                          <div>
                            <h3 className="font-black text-white text-sm">{booking.tripName}</h3>
                            <p className="text-slate-400 text-xs mt-0.5 flex items-center gap-1.5">
                              <MapPin size={10} /> {booking.tripLocation}
                            </p>
                            <div className="flex flex-wrap items-center gap-3 mt-2">
                              <span className="text-[10px] text-slate-500 flex items-center gap-1">
                                <Calendar size={10} /> {booking.travelDate}
                              </span>
                              <span className="text-[10px] text-slate-500 flex items-center gap-1">
                                <Clock size={10} /> {new Date(booking.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 sm:flex-col sm:items-end">
                          <span className="text-lg font-black text-white">₹{Number(booking.tripPrice).toLocaleString('en-IN')}</span>
                          <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold border ${cfg.bg} ${cfg.text} ${cfg.border}`}>
                            {cfg.icon} {booking.paymentStatus}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
