import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Loader2, Plus, Trash2, LogOut, Compass, Calendar, DollarSign,
  X, Check, MapPin, Layers, ShieldCheck, AlertCircle, Edit,
  BookOpen, Phone, Mail, Clock, Search, RefreshCw, ChevronDown,
  CreditCard, TrendingUp, Users, Minus, ArrowDownToLine,
  LayoutDashboard, PhoneCall, MessageSquare, CheckCircle2,
  XCircle, AlertTriangle, Shield, UserCheck, UserX, Menu
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import toast from 'react-hot-toast';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from '../../../store/slices/themeSlice';
import { clearAdminAuth } from '../../../store/slices/authSlice';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';


const API_URL = import.meta.env.VITE_API_URL || 
  (window.location.hostname === "localhost" ? "http://localhost:5000" : `${window.location.protocol}//${window.location.hostname}:5000`);

// ─── STATUS BADGE ──────────────────────────────────────────────────────────────
const StatusBadge = ({ status }) => {
  const cfg = {
    Paid:    { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20', icon: <CheckCircle2 size={10} /> },
    Pending: { bg: 'bg-amber-500/10',   text: 'text-amber-400',   border: 'border-amber-500/20',   icon: <Clock size={10} /> },
    Failed:  { bg: 'bg-red-500/10',     text: 'text-red-400',     border: 'border-red-500/20',     icon: <XCircle size={10} /> },
    Called:  { bg: 'bg-cyan-500/10',    text: 'text-cyan-400',    border: 'border-cyan-500/20',    icon: <PhoneCall size={10} /> },
    Closed:  { bg: 'bg-slate-500/10',   text: 'text-slate-400',   border: 'border-slate-500/20',   icon: <Check size={10} /> },
  }[status] || { bg: 'bg-slate-500/10', text: 'text-slate-400', border: 'border-slate-500/20', icon: null };
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border ${cfg.bg} ${cfg.text} ${cfg.border}`}>
      {cfg.icon}{status || 'Unknown'}
    </span>
  );
};

// ─── BOOKING CARD ──────────────────────────────────────────────────────────────
const BookingCard = ({ booking }) => {
  const colors = [
    'from-[#00bcd4] to-[#0288d1]', 'from-violet-600 to-purple-800',
    'from-emerald-500 to-teal-700', 'from-rose-500 to-pink-700', 'from-amber-500 to-orange-600',
  ];
  const colorIdx = booking._id?.charCodeAt(booking._id.length - 1) % colors.length || 0;
  const initials = booking.fullName?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  const maskedPhone = booking.phone ? booking.phone.slice(0, 2) + '••••••' + booking.phone.slice(-2) : '••••••••••';
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className={`relative w-full max-w-sm bg-gradient-to-br ${colors[colorIdx]} rounded-2xl p-5 shadow-2xl overflow-hidden select-none`}
      style={{ aspectRatio: '1.6 / 1' }}>
      <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full" />
      <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-white/10 rounded-full" />
      <div className="flex justify-between items-start relative z-10">
        <div>
          <p className="text-white/60 text-[9px] font-bold uppercase tracking-widest">WanderOn Travel</p>
          <p className="text-white font-black text-sm mt-0.5">{booking.tripName}</p>
        </div>
        <div className="bg-white/20 backdrop-blur-sm rounded-xl px-3 py-1.5">
          <p className="text-white font-black text-sm">₹{parseFloat(booking.tripPrice || 0).toLocaleString('en-IN')}</p>
        </div>
      </div>
      <div className="flex items-center gap-3 mt-4 relative z-10">
        <div className="w-10 h-7 bg-amber-300/80 rounded-md flex items-center justify-center">
          <div className="grid grid-cols-2 gap-0.5">
            {[...Array(4)].map((_, i) => <div key={i} className="w-1.5 h-1.5 bg-amber-600/60 rounded-[1px]" />)}
          </div>
        </div>
        <p className="text-white/80 font-mono text-xs tracking-widest">{maskedPhone}</p>
      </div>
      <div className="flex justify-between items-end mt-4 relative z-10">
        <div>
          <p className="text-white/50 text-[8px] uppercase font-bold tracking-wider">Traveller</p>
          <p className="text-white font-black text-sm">{booking.fullName}</p>
          <p className="text-white/70 text-[10px] mt-0.5 flex items-center gap-1"><MapPin size={8} />{booking.tripLocation}</p>
        </div>
        <div className="text-right">
          <p className="text-white/50 text-[8px] uppercase font-bold tracking-wider">Travel Date</p>
          <p className="text-white font-bold text-xs">{booking.travelDate || 'N/A'}</p>
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center mt-1 ml-auto">
            <span className="text-white font-black text-xs">{initials}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ─── STAT CARD ─────────────────────────────────────────────────────────────────
const colorMap = {
  emerald: { bg: '#10b98120', text: '#34d399', glow: '#10b98108' },
  cyan:    { bg: '#06b6d420', text: '#22d3ee', glow: '#06b6d408' },
  amber:   { bg: '#f59e0b20', text: '#fbbf24', glow: '#f59e0b08' },
  purple:  { bg: '#a855f720', text: '#c084fc', glow: '#a855f708' },
  rose:    { bg: '#f43f5e20', text: '#fb7185', glow: '#f43f5e08' },
  slate:   { bg: '#64748b20', text: '#94a3b8', glow: '#64748b08' },
};
const StatCard = ({ icon, label, value, sub, color, isDarkMode }) => {
  const c = colorMap[color] || colorMap.slate;
  return (
    <div className={`border rounded-2xl p-6 relative overflow-hidden group transition-all duration-300 ${isDarkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-805 shadow-sm'}`}>
      <div className="absolute top-0 right-0 w-24 h-24 rounded-bl-full transition-all group-hover:scale-110" style={{ background: c.glow }} />
      <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: c.bg, color: c.text }}>{icon}</div>
      <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">{label}</span>
      <h3 className={`text-2xl font-black mt-1 truncate ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{value}</h3>
      {sub && <p className={`text-[10px] mt-1 truncate ${isDarkMode ? 'text-slate-500' : 'text-slate-450'}`}>{sub}</p>}
    </div>
  );
};
// ─── MAIN ADMIN COMPONENT ─────────────────────────────────────────────────────
const Admin = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const token = useSelector(state => state.auth.adminToken);
  const adminUser = useSelector(state => state.auth.adminUser);
  const isDarkMode = useSelector(state => state.theme.isDarkMode);

  useEffect(() => { if (!token || !adminUser) navigate('/admin/login'); }, [token, adminUser, navigate]);

  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // ── TRIPS STATE ──
  const [trips, setTrips] = useState([]);
  const [fetchingTrips, setFetchingTrips] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isAddUpcomingModalOpen, setIsAddUpcomingModalOpen] = useState(false);
  const [editingTripId, setEditingTripId] = useState(null);
  const [deletingTripId, setDeletingTripId] = useState(null);
  const [submittingTrip, setSubmittingTrip] = useState(false);
  const [addError, setAddError] = useState('');
  const [newTrip, setNewTrip] = useState({ title: '', location: '', price: '', duration: '', category: 'Weekend', description: '', image: '', itinerary: [] });
  const [itineraryDay, setItineraryDay] = useState({ title: '', details: '' });
  const [showLocSuggestions, setShowLocSuggestions] = useState(false);
  const [tripSearch, setTripSearch] = useState('');

  // ── BOOKINGS STATE ──
  const [bookings, setBookings] = useState([]);
  const [fetchingBookings, setFetchingBookings] = useState(false);
  const [deletingBookingId, setDeletingBookingId] = useState(null);
  const [bookingSearch, setBookingSearch] = useState('');
  const [expandedBooking, setExpandedBooking] = useState(null);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [bulkDeleting, setBulkDeleting] = useState(false);
  const [showBulkConfirm, setShowBulkConfirm] = useState(false);
  const [updatingStatusId, setUpdatingStatusId] = useState(null);
  const [isEditBookingModalOpen, setIsEditBookingModalOpen] = useState(false);
  const [editBookingData, setEditBookingData] = useState(null);
  const [submittingBookingEdit, setSubmittingBookingEdit] = useState(false);

  // ── CALLBACKS STATE ──
  const [callbacks, setCallbacks] = useState([]);
  const [fetchingCallbacks, setFetchingCallbacks] = useState(false);
  const [callbackSearch, setCallbackSearch] = useState('');
  const [isEditCallbackModalOpen, setIsEditCallbackModalOpen] = useState(false);
  const [editCallbackData, setEditCallbackData] = useState(null);
  const [submittingCallbackEdit, setSubmittingCallbackEdit] = useState(false);

  // ── ENQUIRIES STATE ──
  const [enquiries, setEnquiries] = useState([]);
  const [fetchingEnquiries, setFetchingEnquiries] = useState(false);
  const [enquirySearch, setEnquirySearch] = useState('');
  const [deletingEnquiryId, setDeletingEnquiryId] = useState(null);
  const [deletingCallbackId, setDeletingCallbackId] = useState(null);

  // ── USERS STATE ──
  const [users, setUsers] = useState([]);
  const [fetchingUsers, setFetchingUsers] = useState(false);
  const [userSearch, setUserSearch] = useState('');
  const [deletingUserId, setDeletingUserId] = useState(null);
  const [isEditUserModalOpen, setIsEditUserModalOpen] = useState(false);
  const [editUserData, setEditUserData] = useState(null);
  const [submittingUserEdit, setSubmittingUserEdit] = useState(false);

  // ── THEME STATE ──
  const handleToggleTheme = () => {
    dispatch(toggleTheme());
  };

  // ── BLOGS STATE ──
  const [blogs, setBlogs] = useState([]);
  const [fetchingBlogs, setFetchingBlogs] = useState(false);
  const [blogSearch, setBlogSearch] = useState('');
  const [isAddBlogModalOpen, setIsAddBlogModalOpen] = useState(false);
  const [editingBlogId, setEditingBlogId] = useState(null);
  const [deletingBlogId, setDeletingBlogId] = useState(null);
  const [newBlog, setNewBlog] = useState({ title: '', content: '', author: 'Admin', image: '', category: 'Travel' });

  // ── EVENTS STATE ──
  const [events, setEvents] = useState([]);
  const [fetchingEvents, setFetchingEvents] = useState(false);
  const [eventSearch, setEventSearch] = useState('');
  const [isAddEventModalOpen, setIsAddEventModalOpen] = useState(false);
  const [editingEventId, setEditingEventId] = useState(null);
  const [deletingEventId, setDeletingEventId] = useState(null);
  const [newEvent, setNewEvent] = useState({ title: '', description: '', date: '', location: '', price: '', image: '', category: 'Cultural' });

  // ── BANNERS STATE ──
  const [banners, setBanners] = useState([]);
  const [fetchingBanners, setFetchingBanners] = useState(false);
  const [isAddBannerModalOpen, setIsAddBannerModalOpen] = useState(false);
  const [editingBannerId, setEditingBannerId] = useState(null);
  const [deletingBannerId, setDeletingBannerId] = useState(null);
  const [newBanner, setNewBanner] = useState({ title: '', subtitle: '', imageUrl: '', link: '', active: true });

  // ── TICKETS STATE ──
  const [tickets, setTickets] = useState([]);
  const [fetchingTickets, setFetchingTickets] = useState(false);
  const [ticketSearch, setTicketSearch] = useState('');
  const [deletingTicketId, setDeletingTicketId] = useState(null);
  const [replyText, setReplyText] = useState({});
  const [submittingReply, setSubmittingReply] = useState({});

  // ── NOTIFICATIONS / ANNOUNCEMENTS STATE ──
  const [showNotificationsDropdown, setShowNotificationsDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  // Dynamic system alerts calculated from live bookings, pending callbacks, and open tickets
  const adminNotifications = useMemo(() => {
    const alerts = [];
    
    // 1. Pending Callbacks (High Priority)
    callbacks.filter(c => c.status === 'Pending').slice(0, 3).forEach(c => {
      alerts.push({
        id: `callback-${c._id}`,
        title: '📞 Pending Callback Request',
        message: `${c.fullName} requested callback at ${c.phone}`,
        time: c.createdAt ? new Date(c.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Recent'
      });
    });

    // 2. Recent Paid/Pending Bookings
    bookings.slice(0, 3).forEach(b => {
      alerts.push({
        id: `booking-${b._id}`,
        title: b.paymentStatus === 'Paid' ? '💰 Confirmed Booking' : '⌛ Pending Booking',
        message: `${b.fullName} booked ${b.tripName || 'trip'} (₹${parseFloat(b.tripPrice || 0).toLocaleString('en-IN')})`,
        time: b.createdAt ? new Date(b.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Recent'
      });
    });

    // 3. Open support tickets
    tickets.filter(t => t.status === 'Open').slice(0, 2).forEach(t => {
      alerts.push({
        id: `ticket-${t._id}`,
        title: '🎫 Open Support Ticket',
        message: `[${t.category}] ${t.subject}`,
        time: t.createdAt ? new Date(t.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Recent'
      });
    });

    // 4. Default System Status if no alerts
    if (alerts.length === 0) {
      alerts.push({
        id: 'system-ok',
        title: '🛡️ System Status normal',
        message: 'No pending callbacks, recent bookings, or open tickets.',
        time: 'Now'
      });
    }

    return alerts;
  }, [bookings, callbacks, tickets]);

  // Get active search value and setter based on active tab
  const activeSearch = useMemo(() => {
    switch (activeTab) {
      case 'trips': return { value: tripSearch, setter: setTripSearch, placeholder: 'Search trips...' };
      case 'upcomingTrips': return { value: tripSearch, setter: setTripSearch, placeholder: 'Search upcoming trips...' };
      case 'bookings': return { value: bookingSearch, setter: setBookingSearch, placeholder: 'Search bookings...' };
      case 'callbacks': return { value: callbackSearch, setter: setCallbackSearch, placeholder: 'Search callbacks...' };
      case 'enquiries': return { value: enquirySearch, setter: setEnquirySearch, placeholder: 'Search enquiries...' };
      case 'users': return { value: userSearch, setter: setUserSearch, placeholder: 'Search users...' };
      case 'blogs': return { value: blogSearch, setter: setBlogSearch, placeholder: 'Search blogs...' };
      case 'events': return { value: eventSearch, setter: setEventSearch, placeholder: 'Search events...' };
      case 'tickets': return { value: ticketSearch, setter: setTicketSearch, placeholder: 'Search tickets...' };
      default: return null;
    }
  }, [activeTab, tripSearch, bookingSearch, callbackSearch, enquirySearch, userSearch, blogSearch, eventSearch, ticketSearch]);

  // ─── AUTH HEADER (useMemo so always fresh, no stale closure) ───────────────
  const authHeader = useMemo(() => ({
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }), [token]);

  // ─── FETCH FUNCTIONS ───────────────────────────────────────────────────────
  const fetchTrips = useCallback(async () => {
    setFetchingTrips(true);
    try {
      const res = await fetch(`${API_URL}/api/trips`);
      const data = await res.json();
      if (data.success) setTrips(data.data || []);
      else toast.error('Failed to load trips');
    } catch (err) { console.error(err); toast.error('Cannot reach server'); }
    finally { setFetchingTrips(false); }
  }, []);

  const fetchBookings = useCallback(async () => {
    setFetchingBookings(true);
    try {
      const res = await fetch(`${API_URL}/api/bookings`, { headers: { 'Authorization': `Bearer ${token}` } });
      const data = await res.json();
      if (data.success) setBookings(data.data || []);
      else toast.error(data.message || 'Failed to load bookings');
    } catch (err) { console.error(err); toast.error('Cannot reach server'); }
    finally { setFetchingBookings(false); }
  }, [token]);

  const fetchCallbacks = useCallback(async () => {
    setFetchingCallbacks(true);
    try {
      const res = await fetch(`${API_URL}/api/callbacks`, { headers: { 'Authorization': `Bearer ${token}` } });
      const data = await res.json();
      if (data.success) setCallbacks(data.data || []);
      else toast.error(data.message || 'Failed to load callbacks');
    } catch (err) { console.error(err); toast.error('Cannot reach server'); }
    finally { setFetchingCallbacks(false); }
  }, [token]);

  const fetchEnquiries = useCallback(async () => {
    setFetchingEnquiries(true);
    try {
      const res = await fetch(`${API_URL}/api/enquiries`, { headers: { 'Authorization': `Bearer ${token}` } });
      const data = await res.json();
      if (data.success) setEnquiries(data.data || []);
      else toast.error(data.message || 'Failed to load enquiries');
    } catch (err) { console.error(err); toast.error('Cannot reach server'); }
    finally { setFetchingEnquiries(false); }
  }, [token]);

  const fetchUsers = useCallback(async () => {
    setFetchingUsers(true);
    try {
      const res = await fetch(`${API_URL}/api/users`, { headers: { 'Authorization': `Bearer ${token}` } });
      const data = await res.json();
      if (data.success) setUsers(data.data || []);
      else toast.error(data.message || 'Failed to load users');
    } catch (err) { console.error(err); toast.error('Cannot reach server'); }
    finally { setFetchingUsers(false); }
  }, [token]);

  const fetchBlogs = useCallback(async () => {
    setFetchingBlogs(true);
    try {
      const res = await fetch(`${API_URL}/api/blogs`);
      const data = await res.json();
      if (data.success) setBlogs(data.data || []);
    } catch (err) { console.error(err); }
    finally { setFetchingBlogs(false); }
  }, []);

  const fetchEvents = useCallback(async () => {
    setFetchingEvents(true);
    try {
      const res = await fetch(`${API_URL}/api/events`);
      const data = await res.json();
      if (data.success) setEvents(data.data || []);
    } catch (err) { console.error(err); }
    finally { setFetchingEvents(false); }
  }, []);

  const fetchBanners = useCallback(async () => {
    setFetchingBanners(true);
    try {
      const res = await fetch(`${API_URL}/api/banners`);
      const data = await res.json();
      if (data.success) setBanners(data.data || []);
    } catch (err) { console.error(err); }
    finally { setFetchingBanners(false); }
  }, []);

  const fetchTickets = useCallback(async () => {
    setFetchingTickets(true);
    try {
      const res = await fetch(`${API_URL}/api/tickets`, { headers: { 'Authorization': `Bearer ${token}` } });
      const data = await res.json();
      if (data.success) setTickets(data.data || []);
    } catch (err) { console.error(err); }
    finally { setFetchingTickets(false); }
  }, [token]);

  useEffect(() => {
    console.log('🔑 Token:', token ? token.slice(0, 20) + '...' : 'MISSING');
    console.log('👤 AdminUser:', adminUser);
    console.log('🌐 API_URL:', API_URL);
    if (token && adminUser?.role === 'admin') {
      fetchTrips();
      fetchBookings();
      fetchCallbacks();
      fetchEnquiries();
      fetchUsers();
      fetchBlogs();
      fetchEvents();
      fetchBanners();
      fetchTickets();
    } else {
      console.warn('⚠️ Not fetching — token missing or not admin. Role:', adminUser?.role);
    }
  }, [token, adminUser]);

  // ─── DEBUG: log fetch results ─────────────────────────────────────────────
  useEffect(() => { console.log('📋 Bookings loaded:', bookings.length); }, [bookings]);
  useEffect(() => { console.log('📞 Callbacks loaded:', callbacks.length); }, [callbacks]);
  useEffect(() => { console.log('✉️ Enquiries loaded:', enquiries.length); }, [enquiries]);
  useEffect(() => { console.log('👥 Users loaded:', users.length); }, [users]);
  useEffect(() => { console.log('📝 Blogs loaded:', blogs.length); }, [blogs]);
  useEffect(() => { console.log('🎫 Tickets loaded:', tickets.length); }, [tickets]);

  const handleLogout = () => {
    dispatch(clearAdminAuth());
    toast.success('Logged out successfully'); navigate('/admin/login');
  };

  // ─── ITINERARY ────────────────────────────────────────────────────────────
  const addItineraryDay = () => {
    if (!itineraryDay.title || !itineraryDay.details) return;
    setNewTrip({ ...newTrip, itinerary: [...newTrip.itinerary, { day: newTrip.itinerary.length + 1, ...itineraryDay }] });
    setItineraryDay({ title: '', details: '' });
  };
  const removeItineraryDay = (i) => {
    setNewTrip({ ...newTrip, itinerary: newTrip.itinerary.filter((_, idx) => idx !== i).map((x, idx) => ({ ...x, day: idx + 1 })) });
  };

  // ─── TRIP CRUD ─────────────────────────────────────────────────────────────
  const handleAddTrip = async (e) => {
    e.preventDefault(); setSubmittingTrip(true); setAddError('');
    try {
      const res = await fetch(editingTripId ? `${API_URL}/api/trips/${editingTripId}` : `${API_URL}/api/trips`, {
        method: editingTripId ? 'PUT' : 'POST',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(newTrip)
      });
      const data = await res.json();
      if (data.success) {
        setIsAddModalOpen(false);
        setNewTrip({ title: '', location: '', price: '', duration: '', category: 'Weekend', description: '', image: '', itinerary: [] });
        setEditingTripId(null); fetchTrips();
        toast.success(editingTripId ? '✅ Trip updated!' : '✅ Trip added!');
      } else { setAddError(data.error || data.message || 'Failed to save trip'); toast.error(data.error || 'Save failed'); }
    } catch { setAddError('Error connecting to backend'); toast.error('Server connection error'); }
    finally { setSubmittingTrip(false); }
  };

  const handleDeleteTrip = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/trips/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } });
      const data = await res.json();
      if (data.success) { setTrips(prev => prev.filter(t => t._id !== id)); setDeletingTripId(null); toast.success('Trip deleted'); }
      else toast.error(data.message || 'Delete failed');
    } catch { toast.error('Server error'); }
  };

  // ─── BOOKING CRUD ──────────────────────────────────────────────────────────
  const handleDeleteBooking = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/bookings/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } });
      const data = await res.json();
      if (data.success) { setBookings(prev => prev.filter(b => b._id !== id)); setDeletingBookingId(null); toast.success('Booking deleted'); }
      else toast.error(data.message || 'Delete failed');
    } catch { toast.error('Server error'); }
  };

  const handleUpdateBookingStatus = async (id, status) => {
    setUpdatingStatusId(id);
    try {
      const res = await fetch(`${API_URL}/api/bookings/${id}/status`, {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (data.success) {
        setBookings(prev => prev.map(b => b._id === id ? { ...b, paymentStatus: status } : b));
        toast.success(`Status → ${status}`);
      } else toast.error(data.message || 'Update failed');
    } catch { toast.error('Failed to update status'); }
    finally { setUpdatingStatusId(null); }
  };

  const handleEditBookingSubmit = async (e) => {
    e.preventDefault();
    setSubmittingBookingEdit(true);
    try {
      const res = await fetch(`${API_URL}/api/bookings/${editBookingData._id}`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(editBookingData)
      });
      const data = await res.json();
      if (data.success) {
        setBookings(prev => prev.map(b => b._id === editBookingData._id ? data.data : b));
        setIsEditBookingModalOpen(false);
        setEditBookingData(null);
        toast.success('✅ Booking updated successfully');
      } else toast.error(data.message || 'Failed to update booking');
    } catch { toast.error('Server error'); }
    finally { setSubmittingBookingEdit(false); }
  };

  // ─── BULK DELETE ───────────────────────────────────────────────────────────
  const handleBulkDelete = async () => {
    const count = selectedIds.size;
    setBulkDeleting(true);
    try {
      await Promise.all([...selectedIds].map(id =>
        fetch(`${API_URL}/api/bookings/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } })
      ));
      setBookings(prev => prev.filter(b => !selectedIds.has(b._id)));
      setSelectedIds(new Set()); setShowBulkConfirm(false);
      toast.success(`${count} bookings deleted!`);
    } catch { toast.error('Bulk delete failed'); } finally { setBulkDeleting(false); }
  };

  // ─── CALLBACK CRUD ─────────────────────────────────────────────────────────
  const handleUpdateCallbackStatus = async (id, status) => {
    try {
      const res = await fetch(`${API_URL}/api/callbacks/${id}/status`, {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (data.success) {
        setCallbacks(prev => prev.map(c => c._id === id ? { ...c, status } : c));
        toast.success(`Marked as ${status}`);
      } else toast.error(data.message || 'Update failed');
    } catch { toast.error('Server error'); }
  };

  const handleDeleteCallback = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/callbacks/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } });
      const data = await res.json();
      if (data.success) { setCallbacks(prev => prev.filter(c => c._id !== id)); setDeletingCallbackId(null); toast.success('Lead deleted'); }
      else toast.error(data.message || 'Delete failed');
    } catch { toast.error('Server error'); }
  };

  const handleEditCallbackSubmit = async (e) => {
    e.preventDefault();
    setSubmittingCallbackEdit(true);
    try {
      const res = await fetch(`${API_URL}/api/callbacks/${editCallbackData._id}`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(editCallbackData)
      });
      const data = await res.json();
      if (data.success) {
        setCallbacks(prev => prev.map(c => c._id === editCallbackData._id ? data.data : c));
        setIsEditCallbackModalOpen(false);
        setEditCallbackData(null);
        toast.success('✅ Callback updated successfully');
      } else toast.error(data.message || 'Failed to update callback');
    } catch { toast.error('Server error'); }
    finally { setSubmittingCallbackEdit(false); }
  };

  // ─── ENQUIRY CRUD ──────────────────────────────────────────────────────────
  const handleDeleteEnquiry = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/enquiries/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } });
      const data = await res.json();
      if (data.success) { setEnquiries(prev => prev.filter(e => e._id !== id)); setDeletingEnquiryId(null); toast.success('Enquiry deleted'); }
      else toast.error(data.message || 'Delete failed');
    } catch { toast.error('Server error'); }
  };

  // ─── USER CRUD ─────────────────────────────────────────────────────────────
  const handleDeleteUser = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/users/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } });
      const data = await res.json();
      if (data.success) { setUsers(prev => prev.filter(u => u._id !== id)); setDeletingUserId(null); toast.success('User deleted'); }
      else toast.error(data.message || 'Delete failed');
    } catch { toast.error('Server error'); }
  };

  const handleUpdateUserRole = async (id, role) => {
    try {
      const res = await fetch(`${API_URL}/api/users/${id}/role`, {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ role })
      });
      const data = await res.json();
      if (data.success) {
        setUsers(prev => prev.map(u => u._id === id ? { ...u, role } : u));
        toast.success(`Role → ${role}`);
      } else toast.error(data.message || 'Update failed');
    } catch { toast.error('Server error'); }
  };

  const handleUpdateUserStatus = async (id, isBlocked) => {
    try {
      const res = await fetch(`${API_URL}/api/users/${id}/status`, {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ isBlocked })
      });
      const data = await res.json();
      if (data.success) {
        setUsers(prev => prev.map(u => u._id === id ? { ...u, isBlocked } : u));
        toast.success(isBlocked ? '🔒 User Blocked' : '🔓 User Unblocked');
      } else toast.error(data.message || 'Update failed');
    } catch { toast.error('Server error'); }
  };

  const handleEditUserSubmit = async (e) => {
    e.preventDefault();
    setSubmittingUserEdit(true);
    try {
      const res = await fetch(`${API_URL}/api/users/${editUserData._id}`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: editUserData.name, email: editUserData.email })
      });
      const data = await res.json();
      if (data.success) {
        setUsers(prev => prev.map(u => u._id === editUserData._id ? { ...u, name: editUserData.name, email: editUserData.email } : u));
        setIsEditUserModalOpen(false);
        setEditUserData(null);
        toast.success('✅ User updated successfully');
      } else toast.error(data.message || 'Failed to update user');
    } catch { toast.error('Server error'); }
    finally { setSubmittingUserEdit(false); }
  };

  // ─── BLOG CRUD ─────────────────────────────────────────────────────────────
  const handleAddBlogSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(editingBlogId ? `${API_URL}/api/blogs/${editingBlogId}` : `${API_URL}/api/blogs`, {
        method: editingBlogId ? 'PUT' : 'POST',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(newBlog)
      });
      const data = await res.json();
      if (data.success) {
        setIsAddBlogModalOpen(false);
        setEditingBlogId(null);
        setNewBlog({ title: '', content: '', author: 'Admin', image: '', category: 'Travel' });
        fetchBlogs();
        toast.success(editingBlogId ? '✅ Blog updated' : '✅ Blog added');
      } else toast.error(data.message || 'Failed to save blog');
    } catch { toast.error('Server error'); }
  };

  const handleDeleteBlog = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/blogs/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } });
      const data = await res.json();
      if (data.success) {
        setBlogs(prev => prev.filter(b => b._id !== id));
        setDeletingBlogId(null);
        toast.success('Blog deleted');
      } else toast.error(data.message || 'Delete failed');
    } catch { toast.error('Server error'); }
  };

  // ─── EVENT CRUD ────────────────────────────────────────────────────────────
  const handleAddEventSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(editingEventId ? `${API_URL}/api/events/${editingEventId}` : `${API_URL}/api/events`, {
        method: editingEventId ? 'PUT' : 'POST',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(newEvent)
      });
      const data = await res.json();
      if (data.success) {
        setIsAddEventModalOpen(false);
        setEditingEventId(null);
        setNewEvent({ title: '', description: '', date: '', location: '', price: '', image: '', category: 'Cultural' });
        fetchEvents();
        toast.success(editingEventId ? '✅ Event updated' : '✅ Event added');
      } else toast.error(data.message || 'Failed to save event');
    } catch { toast.error('Server error'); }
  };

  const handleDeleteEvent = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/events/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } });
      const data = await res.json();
      if (data.success) {
        setEvents(prev => prev.filter(e => e._id !== id));
        setDeletingEventId(null);
        toast.success('Event deleted');
      } else toast.error(data.message || 'Delete failed');
    } catch { toast.error('Server error'); }
  };

  // ─── BANNER CRUD ───────────────────────────────────────────────────────────
  const handleAddBannerSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(editingBannerId ? `${API_URL}/api/banners/${editingBannerId}` : `${API_URL}/api/banners`, {
        method: editingBannerId ? 'PUT' : 'POST',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(newBanner)
      });
      const data = await res.json();
      if (data.success) {
        setIsAddBannerModalOpen(false);
        setEditingBannerId(null);
        setNewBanner({ title: '', subtitle: '', imageUrl: '', link: '', active: true });
        fetchBanners();
        toast.success(editingBannerId ? '✅ Banner updated' : '✅ Banner added');
      } else toast.error(data.message || 'Failed to save banner');
    } catch { toast.error('Server error'); }
  };

  const handleDeleteBanner = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/banners/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } });
      const data = await res.json();
      if (data.success) {
        setBanners(prev => prev.filter(b => b._id !== id));
        setDeletingBannerId(null);
        toast.success('Banner deleted');
      } else toast.error(data.message || 'Delete failed');
    } catch { toast.error('Server error'); }
  };

  // ─── TICKET ACTIONS ────────────────────────────────────────────────────────
  const handleUpdateTicketStatus = async (id, status) => {
    try {
      const res = await fetch(`${API_URL}/api/tickets/${id}/status`, {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (data.success) {
        setTickets(prev => prev.map(t => t._id === id ? { ...t, status } : t));
        toast.success(`Ticket marked as ${status}`);
      } else toast.error(data.message || 'Update failed');
    } catch { toast.error('Server error'); }
  };

  const handleReplyToTicketSubmit = async (id) => {
    const text = (replyText[id] || '').trim();
    if (!text) return;
    setSubmittingReply(prev => ({ ...prev, [id]: true }));
    try {
      const res = await fetch(`${API_URL}/api/tickets/${id}/reply`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ sender: 'Admin', message: text })
      });
      const data = await res.json();
      if (data.success) {
        setTickets(prev => prev.map(t => t._id === id ? data.data : t));
        setReplyText(prev => ({ ...prev, [id]: '' }));
        toast.success('Reply submitted');
      } else toast.error(data.message || 'Reply failed');
    } catch { toast.error('Server error'); }
    finally { setSubmittingReply(prev => ({ ...prev, [id]: false })); }
  };

  const handleDeleteTicket = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/tickets/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } });
      const data = await res.json();
      if (data.success) {
        setTickets(prev => prev.filter(t => t._id !== id));
        setDeletingTicketId(null);
        toast.success('Ticket deleted');
      } else toast.error(data.message || 'Delete failed');
    } catch { toast.error('Server error'); }
  };


  // ─── FILTERS ───────────────────────────────────────────────────────────────
  const filteredTrips = trips.filter(t => {
    const q = tripSearch.toLowerCase();
    return t.title?.toLowerCase().includes(q) || t.location?.toLowerCase().includes(q) || t.category?.toLowerCase().includes(q);
  });
  const filteredBookings = bookings.filter(b => {
    const q = bookingSearch.toLowerCase();
    return b.fullName?.toLowerCase().includes(q) || b.tripName?.toLowerCase().includes(q) ||
           b.email?.toLowerCase().includes(q) || b.phone?.includes(q);
  });
  const filteredCallbacks = callbacks.filter(c => {
    const q = callbackSearch.toLowerCase();
    return c.name?.toLowerCase().includes(q) || c.phone?.includes(q) || c.email?.toLowerCase().includes(q);
  });
  const filteredEnquiries = enquiries.filter(e => {
    const q = enquirySearch.toLowerCase();
    return e.name?.toLowerCase().includes(q) || e.email?.toLowerCase().includes(q) || e.phone?.includes(q);
  });
  const filteredUsers = users.filter(u => {
    const q = userSearch.toLowerCase();
    return u.name?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q);
  });
  const filteredBlogs = blogs.filter(b => {
    const q = blogSearch.toLowerCase();
    return b.title?.toLowerCase().includes(q) || b.category?.toLowerCase().includes(q);
  });
  const filteredEvents = events.filter(e => {
    const q = eventSearch.toLowerCase();
    return e.title?.toLowerCase().includes(q) || e.location?.toLowerCase().includes(q);
  });
  const filteredTickets = tickets.filter(t => {
    const q = ticketSearch.toLowerCase();
    return t.subject?.toLowerCase().includes(q) || t.user?.name?.toLowerCase().includes(q) || t.user?.email?.toLowerCase().includes(q);
  });

  const allSelected = filteredBookings.length > 0 && filteredBookings.every(b => selectedIds.has(b._id));
  const someSelected = filteredBookings.some(b => selectedIds.has(b._id));
  const toggleSelectAll = () => {
    if (allSelected) setSelectedIds(prev => { const s = new Set(prev); filteredBookings.forEach(b => s.delete(b._id)); return s; });
    else setSelectedIds(prev => { const s = new Set(prev); filteredBookings.forEach(b => s.add(b._id)); return s; });
  };
  const toggleSelect = (id) => setSelectedIds(prev => { const s = new Set(prev); s.has(id) ? s.delete(id) : s.add(id); return s; });

  // ─── ANALYTICS ─────────────────────────────────────────────────────────────
  const totalRevenue = bookings.reduce((sum, b) => sum + (parseFloat(b.tripPrice) || 0), 0);
  const avgRevenue = bookings.length ? Math.round(totalRevenue / bookings.length) : 0;
  const highestBooking = bookings.reduce((max, b) => parseFloat(b.tripPrice) > parseFloat(max?.tripPrice || 0) ? b : max, null);
  const pendingCallbacks = callbacks.filter(c => c.status === 'Pending').length;
  const totalTrips = trips.length;
  const averagePrice = trips.length ? Math.round(trips.reduce((acc, curr) => acc + (curr.price || 0), 0) / trips.length) : 0;
  const categoriesCount = trips.reduce((acc, curr) => { const cat = curr.category || 'Weekend'; acc[cat] = (acc[cat] || 0) + 1; return acc; }, { Himalayan: 0, Weekend: 0, International: 0, Upcoming: 0 });
  const priceTiers = trips.reduce((acc, curr) => { const p = curr.price || 0; if (p < 10000) acc.budget += 1; else if (p <= 25000) acc.standard += 1; else acc.premium += 1; return acc; }, { budget: 0, standard: 0, premium: 0 });
  const maxPriceTierCount = Math.max(priceTiers.budget, priceTiers.standard, priceTiers.premium, 1);

  const monthlyRevenue = (() => {
    const months = {};
    bookings.forEach(b => {
      const d = new Date(b.createdAt);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      months[key] = (months[key] || 0) + (parseFloat(b.tripPrice) || 0);
    });
    return Object.entries(months).sort().slice(-6).map(([key, val]) => ({
      label: new Date(key + '-01').toLocaleDateString('en-IN', { month: 'short', year: '2-digit' }), value: val
    }));
  })();
  const maxMonthlyVal = Math.max(...monthlyRevenue.map(m => m.value), 1);

  // ─── PDF EXPORT ────────────────────────────────────────────────────────────
  const exportToPDF = () => {
    try {
      const doc = new jsPDF();
      doc.setFontSize(20); doc.text("WanderOn Bookings Report", 14, 22);
      doc.setFontSize(10);
      doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 30);
      doc.text(`Total Revenue: Rs. ${totalRevenue.toLocaleString('en-IN')}`, 14, 36);
      autoTable(doc, {
        head: [["Date", "Name", "Trip", "Phone", "Amount", "Status"]],
        body: bookings.map(b => [
          new Date(b.createdAt).toLocaleDateString(), b.fullName, b.tripName, b.phone,
          `Rs. ${b.tripPrice}`, b.paymentStatus || 'Pending'
        ]),
        startY: 42, theme: 'grid',
        styles: { fontSize: 8, cellPadding: 3 },
        headStyles: { fillColor: [0, 188, 212] }
      });
      doc.save(`WanderOn_Bookings_${new Date().toISOString().split('T')[0]}.pdf`);
      toast.success("PDF Downloaded successfully!");
    } catch (error) {
      console.error("PDF generation failed:", error);
      toast.error("Failed to generate PDF");
    }
  };

  if (!token || !adminUser) return null;

  // ─── SIDEBAR TABS CONFIG ───────────────────────────────────────────────────
  const tabs = adminUser?.role === 'admin' ? [
    { id: 'overview',      icon: <LayoutDashboard size={18} />, label: 'Overview' },
    { id: 'trips',         icon: <Compass size={18} />,         label: 'Trips' },
    { id: 'upcomingTrips', icon: <Clock size={18} />,           label: 'Upcoming Trips', badge: trips.filter(t => t.category === 'Upcoming').length },
    { id: 'blogs',         icon: <Layers size={18} />,          label: 'Blogs' },
    { id: 'events',        icon: <Calendar size={18} />,        label: 'Events' },
    { id: 'banners',       icon: <Layers size={18} className="rotate-90" />, label: 'Banners' },
    { id: 'bookings',      icon: <BookOpen size={18} />,        label: 'Bookings',   badge: bookings.length },
    { id: 'revenue',       icon: <TrendingUp size={18} />,      label: 'Revenue' },
    { id: 'callbacks',     icon: <PhoneCall size={18} />,       label: 'Callbacks',  badge: pendingCallbacks, badgeColor: 'amber' },
    { id: 'enquiries',     icon: <MessageSquare size={18} />,   label: 'Enquiries',  badge: enquiries.length },
    { id: 'tickets',       icon: <AlertCircle size={18} />,     label: 'Tickets',    badge: tickets.filter(t => t.status === 'Open').length, badgeColor: 'amber' },
    { id: 'users',         icon: <Users size={18} />,           label: 'Users',      badge: users.length },
  ] : [];

  // ─── RENDER ────────────────────────────────────────────────────────────────
  return (
    <div className={`min-h-[60vh] flex flex-col lg:flex-row font-sans transition-colors duration-300 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>

      {/* Mobile Top Header */}
      <div className={`lg:hidden flex items-center justify-between px-6 py-4 border-b flex-shrink-0 z-50 transition-colors duration-300 ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
        <div className="flex items-center gap-3">
          <div className="bg-[#00bcd4] text-white p-2 rounded-xl"><ShieldCheck size={20} /></div>
          <div>
            <h2 className={`font-black text-sm tracking-wider ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>WANDERON</h2>
            <span className="text-[9px] text-cyan-400 font-bold uppercase tracking-widest">Admin Panel</span>
          </div>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className={`p-2 rounded-xl border transition-all ${isDarkMode ? 'border-slate-800 text-white hover:bg-slate-800' : 'border-slate-200 text-slate-800 hover:bg-slate-100'}`}>
          {isSidebarOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Sidebar Backdrop Overlay */}
      {isSidebarOpen && (
        <div onClick={() => setIsSidebarOpen(false)} className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-xs z-40" />
      )}

      {/* ═══ SIDEBAR ═══ */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 border-r p-6 flex flex-col justify-between flex-shrink-0 transition-all duration-300 lg:static lg:translate-x-0 ${isSidebarOpen ? 'max-lg:translate-x-0 shadow-2xl' : 'max-lg:-translate-x-full'} lg:min-h-[60vh] ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
        <div className="flex flex-col flex-1 min-h-0">
          <div className="flex items-center justify-between mb-6 flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="bg-[#00bcd4] text-white p-2 rounded-xl shadow-md"><ShieldCheck size={24} /></div>
              <div>
                <h2 className={`font-black text-lg tracking-wider ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>WANDERON</h2>
                <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">
                  {adminUser?.role === 'admin' ? "Admin Control Panel" : "User Dashboard"}
                </span>
              </div>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition">
              <X size={16} />
            </button>
          </div>

          <div className={`border rounded-2xl p-4 mb-6 transition-colors duration-300 flex-shrink-0 ${isDarkMode ? 'bg-slate-950/40 border-slate-800/80' : 'bg-slate-100 border-slate-200'}`}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#00bcd4]/10 text-[#00bcd4] flex items-center justify-center font-black text-lg flex-shrink-0">
                {adminUser?.name?.charAt(0).toUpperCase() || 'A'}
              </div>
              <div className="min-w-0">
                <p className={`font-bold text-sm truncate ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>{adminUser?.name}</p>
                <p className="text-[10px] text-gray-500 font-medium truncate">{adminUser?.email}</p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto pr-1 no-scrollbar">
            {adminUser?.role === 'admin' && (
              <nav className="space-y-1">
                {tabs.map(tab => (
                  <button key={tab.id} onClick={() => { setActiveTab(tab.id); setIsSidebarOpen(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-2 rounded-xl font-bold text-sm transition-all ${activeTab === tab.id ? (isDarkMode ? 'bg-[#00bcd4]/10 text-cyan-400' : 'bg-cyan-500/10 text-cyan-600') : (isDarkMode ? 'text-slate-400 hover:bg-slate-800/60 hover:text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950')}`}>
                    {tab.icon} {tab.label}
                    {tab.badge > 0 && (
                      <span className={`ml-auto text-[10px] font-black px-2 py-0.5 rounded-full ${tab.badgeColor === 'amber' ? 'bg-amber-500/20 text-amber-400' : 'bg-cyan-500/20 text-cyan-400'}`}>
                        {tab.badge}
                      </span>
                    )}
                  </button>
                ))}
              </nav>
            )}
          </div>
        </div>

        <button onClick={handleLogout}
          className="flex items-center justify-center gap-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 px-4 py-2.5 rounded-xl font-bold text-sm transition-all mt-4 border border-red-500/15 cursor-pointer hover:border-red-500/30 flex-shrink-0">
          <LogOut size={18} /> LOGOUT SYSTEM
        </button>
      </aside>

      {/* ═══ MAIN CONTENT ═══ */}
      <main className="flex-1 p-4 md:p-6 min-w-0 flex flex-col min-h-[60vh]">
        
        {/* ═══ TOP NAVBAR/HEADER ═══ */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4 pb-4 border-b border-slate-800/40 relative z-40">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder={activeSearch ? activeSearch.placeholder : "Search active tab..."} 
              value={activeSearch ? activeSearch.value : ''}
              onChange={e => activeSearch && activeSearch.setter(e.target.value)}
              disabled={!activeSearch}
              className={`w-full rounded-xl pl-10 pr-4 py-2.5 outline-none text-xs transition-all ${!activeSearch ? 'opacity-50 cursor-not-allowed' : ''} ${isDarkMode ? 'bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:border-cyan-500' : 'bg-white border border-slate-200 text-slate-800 placeholder-slate-400 focus:border-cyan-600'}`} />
          </div>

          <div className="flex items-center gap-3 ml-auto">
            {/* Dark/Light mode Toggle */}
            <button onClick={handleToggleTheme} className={`p-2.5 rounded-xl border transition-all cursor-pointer ${isDarkMode ? 'bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'}`} title="Toggle Theme">
              {isDarkMode ? '☀️' : '🌙'}
            </button>

             {/* Notification Bell with Dropdown */}
            <div className="relative">
              <button onClick={() => { setShowNotificationsDropdown(!showNotificationsDropdown); setShowProfileDropdown(false); }} className={`p-2.5 rounded-xl border transition-all cursor-pointer relative ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'}`}>
                <AlertCircle size={18} />
                {adminNotifications.length > 0 && adminNotifications[0].id !== 'system-ok' && (
                  <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-red-500 text-[8px] font-black text-white flex items-center justify-center">
                    {adminNotifications.length}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {showNotificationsDropdown && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className={`absolute right-0 mt-2 w-80 rounded-2xl border p-4 shadow-xl z-50 ${isDarkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-800'}`}>
                    <h4 className="font-bold text-xs uppercase tracking-wider mb-3">System Alerts</h4>
                    <div className="space-y-3">
                      {adminNotifications.map(n => (
                        <div key={n.id} className="text-xs pb-2 last:pb-0 border-b last:border-0 border-slate-800/40">
                          <p className="font-bold">{n.title}</p>
                          <p className="text-slate-400 mt-0.5">{n.message}</p>
                          <span className="text-[9px] text-gray-500 mt-1 block">{n.time}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button onClick={() => { setShowProfileDropdown(!showProfileDropdown); setShowNotificationsDropdown(false); }} className="flex items-center gap-2 p-1.5 rounded-xl border border-slate-800/20 hover:border-slate-800/40 transition-all cursor-pointer">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-black text-sm">
                  {adminUser?.name?.charAt(0).toUpperCase()}
                </div>
                <span className={`text-xs font-bold hidden sm:inline ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>{adminUser?.name}</span>
                <ChevronDown size={14} className={isDarkMode ? 'text-slate-400' : 'text-slate-600'} />
              </button>

              <AnimatePresence>
                {showProfileDropdown && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className={`absolute right-0 mt-2 w-48 rounded-2xl border p-2 shadow-xl z-50 ${isDarkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-850'}`}>
                    <div className="p-3 border-b border-slate-800/40 text-xs">
                      <p className="font-bold">{adminUser?.name}</p>
                      <p className="text-slate-400 truncate mt-0.5">{adminUser?.email}</p>
                    </div>
                    <button onClick={handleLogout} className="w-full text-left p-2.5 hover:bg-red-500/10 text-red-400 text-xs font-bold rounded-xl transition flex items-center gap-2 cursor-pointer mt-1">
                      <LogOut size={14} /> Log Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {adminUser?.role === 'admin' ? (
          <>




            {/* ══════════ OVERVIEW TAB ══════════ */}
            {activeTab === 'overview' && (
              <>
                <div className="mb-6">
                  <h1 className={`text-3xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Overview</h1>
                  <p className="text-gray-400 text-sm mt-1">Real-time snapshot of your entire platform.</p>
                </div>

                {/* KPI Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                  <StatCard icon={<DollarSign size={22} />} label="Total Revenue" value={`₹${totalRevenue.toLocaleString('en-IN')}`} sub={`${bookings.length} bookings`} color="emerald" isDarkMode={isDarkMode} />
                  <StatCard icon={<BookOpen size={22} />} label="Total Bookings" value={bookings.length} sub={`${bookings.filter(b=>b.paymentStatus==='Paid').length} paid`} color="cyan" isDarkMode={isDarkMode} />
                  <StatCard icon={<Compass size={22} />} label="Active Trips" value={totalTrips} sub={`Avg ₹${averagePrice.toLocaleString('en-IN')}`} color="amber" isDarkMode={isDarkMode} />
                  <StatCard icon={<PhoneCall size={22} />} label="Pending Leads" value={pendingCallbacks} sub={`${callbacks.length} total callbacks`} color="purple" isDarkMode={isDarkMode} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-6">
                  {/* Recent Bookings */}
                  <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">
                    <div className="px-6 py-5 border-b border-slate-800 flex items-center justify-between">
                      <span className="font-black text-sm uppercase tracking-wider text-slate-300 flex items-center gap-2"><BookOpen size={16} className="text-cyan-400" />Recent Bookings</span>
                      <button onClick={() => setActiveTab('bookings')} className="text-xs text-cyan-400 hover:text-cyan-300 font-bold transition">View All →</button>
                    </div>
                    <div className="divide-y divide-slate-800/60">
                      {bookings.slice(0, 5).map(b => (
                        <div key={b._id} className="px-6 py-4 flex items-center justify-between hover:bg-slate-800/20 transition">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-black text-sm">
                              {b.fullName?.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="text-sm font-bold text-white">{b.fullName}</p>
                              <p className="text-[10px] text-slate-400">{b.tripName}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-black text-white">₹{parseFloat(b.tripPrice || 0).toLocaleString('en-IN')}</p>
                            <StatusBadge status={b.paymentStatus || 'Pending'} />
                          </div>
                        </div>
                      ))}
                      {bookings.length === 0 && <div className="py-12 text-center text-slate-500 text-sm">No bookings yet</div>}
                    </div>
                  </div>

                  {/* Recent Callbacks */}
                  <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">
                    <div className="px-6 py-5 border-b border-slate-800 flex items-center justify-between">
                      <span className="font-black text-sm uppercase tracking-wider text-slate-300 flex items-center gap-2"><PhoneCall size={16} className="text-amber-400" />Recent Leads</span>
                      <button onClick={() => setActiveTab('callbacks')} className="text-xs text-cyan-400 hover:text-cyan-300 font-bold transition">View All →</button>
                    </div>
                    <div className="divide-y divide-slate-800/60">
                      {callbacks.slice(0, 5).map(c => (
                        <div key={c._id} className="px-6 py-4 flex items-center justify-between hover:bg-slate-800/20 transition">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-black text-sm">
                              {c.name?.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="text-sm font-bold text-white">{c.name}</p>
                              <p className="text-[10px] text-slate-400 flex items-center gap-1"><Phone size={9} />{c.phone}</p>
                            </div>
                          </div>
                          <StatusBadge status={c.status || 'Pending'} />
                        </div>
                      ))}
                      {callbacks.length === 0 && <div className="py-12 text-center text-slate-500 text-sm">No callback requests</div>}
                    </div>
                  </div>
                </div>

                {/* Quick Stats Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-3">Booking Status Breakdown</p>
                    {['Paid', 'Pending', 'Failed'].map(s => {
                      const count = bookings.filter(b => (b.paymentStatus || 'Pending') === s).length;
                      const pct = bookings.length ? Math.round((count / bookings.length) * 100) : 0;
                      const colors = { Paid: 'bg-emerald-500', Pending: 'bg-amber-500', Failed: 'bg-red-500' };
                      return (
                        <div key={s} className="mb-3">
                          <div className="flex justify-between text-xs mb-1"><span className="text-slate-400 font-bold">{s}</span><span className="text-white font-black">{count} ({pct}%)</span></div>
                          <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8 }} className={`h-full ${colors[s]} rounded-full`} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-3">Enquiries Overview</p>
                    <h3 className="text-4xl font-black text-white">{enquiries.length}</h3>
                    <p className="text-xs text-slate-500 mt-1">Total contact enquiries received</p>
                    <button onClick={() => setActiveTab('enquiries')} className="mt-4 text-xs text-cyan-400 hover:text-cyan-300 font-bold transition">Manage Enquiries →</button>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-3">Users Overview</p>
                    <h3 className="text-4xl font-black text-white">{users.length}</h3>
                    <p className="text-xs text-slate-500 mt-1">{users.filter(u => u.role === 'admin').length} admins · {users.filter(u => u.role === 'user').length} users</p>
                    <button onClick={() => setActiveTab('users')} className="mt-4 text-xs text-cyan-400 hover:text-cyan-300 font-bold transition">Manage Users →</button>
                  </div>
                </div>
              </>
            )}

            {/* ══════════ TRIPS TAB ══════════ */}
            {activeTab === 'trips' && (
              <>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
                  <div>
                    <h1 className={`text-3xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Trips Inventory</h1>
                    <p className="text-gray-400 text-sm mt-1">Add, update or remove items from the travel catalog.</p>
                  </div>
                  <button onClick={() => { setEditingTripId(null); setNewTrip({ title: '', location: '', price: '', duration: '', category: 'Weekend', description: '', image: '', itinerary: [] }); setIsAddModalOpen(true); }}
                    className="bg-[#00bcd4] hover:bg-[#00acc1] text-white px-5 py-3 rounded-xl font-black flex items-center gap-2 shadow-lg shadow-[#00bcd4]/20 transition-all hover:-translate-y-0.5 cursor-pointer text-sm">
                    <Plus size={18} /> ADD NEW EXPEDITION
                  </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                  {[
                    { icon: <Compass className="w-6 h-6" />, label: 'Total Active Trips', value: totalTrips, color: 'cyan' },
                    { icon: <DollarSign className="w-6 h-6" />, label: 'Avg Package Price', value: `₹${averagePrice.toLocaleString('en-IN')}`, color: 'amber' },
                    { icon: <Calendar className="w-6 h-6" />, label: 'Weekend Getaways', value: categoriesCount.Weekend, color: 'purple' },
                    { icon: <Layers className="w-6 h-6" />, label: 'Himalayan / Int.', value: categoriesCount.Himalayan + categoriesCount.International, color: 'emerald' },
                  ].map((card, i) => <StatCard key={i} {...card} isDarkMode={isDarkMode} />)}
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
                  <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
                    <h3 className="font-black text-sm uppercase tracking-wider text-slate-300 mb-6 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#00bcd4]" /> Category Share
                    </h3>
                    <div className="flex flex-col sm:flex-row items-center justify-around gap-6">
                      <div className="relative w-40 h-40 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={[
                                { name: 'Weekend', value: categoriesCount.Weekend || 0, color: '#fbbf24' },
                                { name: 'Himalayan', value: categoriesCount.Himalayan || 0, color: '#00bcd4' },
                                { name: 'International', value: categoriesCount.International || 0, color: '#a855f7' },
                                { name: 'Upcoming', value: categoriesCount.Upcoming || 0, color: '#10b981' }
                              ]}
                              cx="50%"
                              cy="50%"
                              innerRadius={45}
                              outerRadius={65}
                              paddingAngle={4}
                              dataKey="value"
                            >
                              <Cell fill="#fbbf24" />
                              <Cell fill="#00bcd4" />
                              <Cell fill="#a855f7" />
                              <Cell fill="#10b981" />
                            </Pie>
                            <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }} />
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute flex flex-col items-center pointer-events-none">
                          <span className="text-xl font-black text-white">{totalTrips}</span>
                          <span className="text-[9px] text-gray-500 uppercase font-bold tracking-wider">Total</span>
                        </div>
                      </div>
                      <div className="flex-1 space-y-3 w-full">
                        {[{ label: 'Weekend', color: 'bg-amber-500', count: categoriesCount.Weekend }, { label: 'Himalayan', color: 'bg-[#00bcd4]', count: categoriesCount.Himalayan }, { label: 'International', color: 'bg-purple-500', count: categoriesCount.International }, { label: 'Upcoming', color: 'bg-emerald-500', count: categoriesCount.Upcoming }].map((item, i) => (
                          <div key={i} className="flex items-center justify-between border-b border-slate-800/60 pb-1.5 last:border-0">
                            <div className="flex items-center gap-2"><span className={`w-2.5 h-2.5 rounded-full ${item.color}`} /><span className="text-xs font-bold text-slate-300">{item.label}</span></div>
                            <span className="text-xs font-black text-white">{item.count} ({totalTrips ? Math.round((item.count/totalTrips)*100) : 0}%)</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
                    <h3 className="font-black text-sm uppercase tracking-wider text-slate-300 mb-6 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-purple-500" /> Price Distribution
                    </h3>
                    <div className="h-40">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={[
                            { name: 'Budget (<10k)', count: priceTiers.budget || 0, fill: '#00bcd4' },
                            { name: 'Standard', count: priceTiers.standard || 0, fill: '#fbbf24' },
                            { name: 'Premium (>25k)', count: priceTiers.premium || 0, fill: '#a855f7' }
                          ]}
                          margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                          <XAxis dataKey="name" stroke="#64748b" fontSize={9} tickLine={false} />
                          <YAxis stroke="#64748b" fontSize={9} tickLine={false} allowDecimals={false} />
                          <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }} />
                          <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                            <Cell fill="#00bcd4" />
                            <Cell fill="#fbbf24" />
                            <Cell fill="#a855f7" />
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  </div>

                {/* Search */}
                <div className="mb-6 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                  <input type="text" placeholder="Search trips by title, location, category..." value={tripSearch} onChange={e => setTripSearch(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-cyan-500 text-white text-sm placeholder-slate-500 transition" />
                </div>

                {/* Trips Table */}
                <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
                  <div className="px-6 py-5 border-b border-slate-800 flex items-center justify-between">
                    <span className="font-black text-sm uppercase tracking-wider text-slate-300">Expeditions List</span>
                    <div className="flex items-center gap-3">
                      {fetchingTrips && <Loader2 className="animate-spin text-cyan-400 w-5 h-5" />}
                      <button onClick={fetchTrips} className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"><RefreshCw size={14} /></button>
                    </div>
                  </div>
                  <div className="overflow-x-auto w-full pb-4">
                    {filteredTrips.length > 0 ? (
                      <table className="w-full min-w-[800px] text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-800 text-[10px] text-gray-400 uppercase tracking-widest font-black bg-slate-950/40">
                            <th className="px-6 py-4">Trip Details</th><th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4">Duration</th><th className="px-6 py-4">Price</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60 text-sm">
                          {filteredTrips.map((trip) => (
                            <tr key={trip._id} className="hover:bg-slate-800/20 transition">
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                  <img src={trip.image || trip.mainImage || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=200&auto=format&fit=crop'} alt={trip.title} className="w-12 h-12 object-cover rounded-xl border border-slate-800" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=200&auto=format&fit=crop'; }} />
                                  <div>
                                    <span className="font-bold text-white block">{trip.title}</span>
                                    <span className="text-xs text-gray-400 flex items-center gap-1 mt-0.5"><MapPin size={10} className="text-cyan-400" />{trip.location}</span>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4">
                                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${trip.category === 'Himalayan' ? 'bg-cyan-500/10 text-cyan-400' : trip.category === 'Weekend' ? 'bg-amber-500/10 text-amber-400' : trip.category === 'International' ? 'bg-purple-500/10 text-purple-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                                  <Check size={10} />{trip.category || 'Standard'}
                                </span>
                              </td>
                              <td className="px-6 py-4 font-semibold text-slate-300">{trip.duration}</td>
                              <td className="px-6 py-4 font-black text-white">₹{trip.price?.toLocaleString('en-IN')}</td>
                              <td className="px-6 py-4 text-right">
                                <div className="flex justify-end gap-2">
                                  <button onClick={() => { setEditingTripId(trip._id); setNewTrip({ ...trip, image: trip.image || trip.mainImage || '' }); setIsAddModalOpen(true); }} className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/10 text-amber-400 hover:bg-amber-500/20 transition cursor-pointer"><Edit size={16} /></button>
                                  <button onClick={() => setDeletingTripId(trip._id)} className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/10 text-red-400 hover:bg-red-500/20 transition cursor-pointer"><Trash2 size={16} /></button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : !fetchingTrips ? (
                      <div className="text-center py-20"><Compass className="w-12 h-12 text-slate-700 mx-auto mb-4 animate-pulse" /><h4 className="text-slate-400 font-bold text-lg">No Expeditions Yet</h4></div>
                    ) : (
                      <div className="text-center py-20"><Loader2 className="animate-spin text-cyan-400 w-10 h-10 mx-auto mb-4" /></div>
                    )}
                  </div>
                </div>
              </>
            )}



            {/* ══════════ UPCOMING TRIPS TAB ══════════ */}
            {activeTab === 'upcomingTrips' && (
              <>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
                  <div>
                    <h1 className={`text-3xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Upcoming Trips</h1>
                    <p className="text-gray-400 text-sm mt-1">Manage scheduled upcoming wanderon experiences.</p>
                  </div>
                  <button onClick={() => { setEditingTripId(null); setNewTrip({ title: '', location: '', price: '', duration: '', category: 'Upcoming', description: '', image: '', itinerary: [] }); setIsAddUpcomingModalOpen(true); }}
                    className="bg-[#00bcd4] hover:bg-[#00acc1] text-white px-5 py-3 rounded-xl font-black flex items-center gap-2 shadow-lg shadow-[#00bcd4]/20 transition-all hover:-translate-y-0.5 cursor-pointer text-sm">
                    <Plus size={18} /> ADD UPCOMING EXPEDITION
                  </button>
                </div>

                {/* Search */}
                <div className="mb-6 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                  <input type="text" placeholder="Search upcoming trips..." value={tripSearch} onChange={e => setTripSearch(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-cyan-500 text-white text-sm placeholder-slate-500 transition" />
                </div>

                {/* Trips Table */}
                <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
                  <div className="px-6 py-5 border-b border-slate-800 flex items-center justify-between">
                    <span className="font-black text-sm uppercase tracking-wider text-slate-300">Upcoming Expeditions List</span>
                    <div className="flex items-center gap-3">
                      {fetchingTrips && <Loader2 className="animate-spin text-cyan-400 w-5 h-5" />}
                      <button onClick={fetchTrips} className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"><RefreshCw size={14} /></button>
                    </div>
                  </div>
                  <div className="overflow-x-auto w-full pb-4">
                    {trips.filter(t => t.category === 'Upcoming').filter(t => {
                      const q = tripSearch.toLowerCase();
                      return t.title?.toLowerCase().includes(q) || t.location?.toLowerCase().includes(q);
                    }).length > 0 ? (
                      <table className="w-full min-w-[800px] text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-800 text-[10px] text-gray-400 uppercase tracking-widest font-black bg-slate-950/40">
                            <th className="px-6 py-4">Trip Details</th><th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4">Duration</th><th className="px-6 py-4">Price</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60 text-sm">
                          {trips.filter(t => t.category === 'Upcoming').filter(t => {
                            const q = tripSearch.toLowerCase();
                            return t.title?.toLowerCase().includes(q) || t.location?.toLowerCase().includes(q);
                          }).map((trip) => (
                            <tr key={trip._id} className="hover:bg-slate-800/20 transition">
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                  <img src={trip.image || trip.mainImage || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=200&auto=format&fit=crop'} alt={trip.title} className="w-12 h-12 object-cover rounded-xl border border-slate-800" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=200&auto=format&fit=crop'; }} />
                                  <div>
                                    <span className="font-bold text-white block">{trip.title}</span>
                                    <span className="text-xs text-gray-400 flex items-center gap-1 mt-0.5"><MapPin size={10} className="text-cyan-400" />{trip.location}</span>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400">
                                  <Check size={10} />Upcoming
                                </span>
                              </td>
                              <td className="px-6 py-4 font-semibold text-slate-300">{trip.duration}</td>
                              <td className="px-6 py-4 font-black text-white">₹{trip.price?.toLocaleString('en-IN')}</td>
                              <td className="px-6 py-4 text-right">
                                <div className="flex justify-end gap-2">
                                  <button onClick={() => { setEditingTripId(trip._id); setNewTrip({ ...trip, image: trip.image || trip.mainImage || '' }); setIsAddUpcomingModalOpen(true); }} className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/10 text-amber-400 hover:bg-amber-500/20 transition cursor-pointer"><Edit size={16} /></button>
                                  <button onClick={() => setDeletingTripId(trip._id)} className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/10 text-red-400 hover:bg-red-500/20 transition cursor-pointer"><Trash2 size={16} /></button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : !fetchingTrips ? (
                      <div className="text-center py-20"><Calendar className="w-12 h-12 text-slate-700 mx-auto mb-4 animate-pulse" /><h4 className="text-slate-400 font-bold text-lg">No Upcoming Trips found</h4></div>
                    ) : (
                      <div className="text-center py-20"><Loader2 className="animate-spin text-cyan-400 w-10 h-10 mx-auto mb-4" /></div>
                    )}
                  </div>
                </div>
              </>
            )}

            {/* ══════════ BOOKINGS TAB ══════════ */}
            {activeTab === 'bookings' && (
              <>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
                  <div>
                    <h1 className={`text-3xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Bookings Manager</h1>
                    <p className="text-gray-400 text-sm mt-1">{bookings.length} total booking{bookings.length !== 1 ? 's' : ''} received</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button onClick={exportToPDF} className="flex items-center gap-2 bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500 hover:text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all">
                      <ArrowDownToLine size={16} /> Export PDF
                    </button>
                    {selectedIds.size > 0 && (
                      <motion.button initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                        onClick={() => setShowBulkConfirm(true)}
                        className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2.5 rounded-xl font-black text-sm transition cursor-pointer">
                        <Trash2 size={15} /> Delete ({selectedIds.size})
                      </motion.button>
                    )}
                    <button onClick={fetchBookings} className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2.5 rounded-xl font-bold text-sm transition cursor-pointer border border-slate-700">
                      <RefreshCw size={15} className={fetchingBookings ? 'animate-spin' : ''} /> Refresh
                    </button>
                  </div>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                  <StatCard icon={<Users size={20} />} label="Total Bookings" value={bookings.length} sub={selectedIds.size > 0 ? `${selectedIds.size} selected` : undefined} color="cyan" isDarkMode={isDarkMode} />
                  <StatCard icon={<DollarSign size={20} />} label="Total Revenue" value={`₹${totalRevenue.toLocaleString('en-IN')}`} sub={`Avg ₹${avgRevenue.toLocaleString('en-IN')}/booking`} color="emerald" isDarkMode={isDarkMode} />
                  <StatCard icon={<Clock size={20} />} label="Latest Booking" value={bookings[0]?.fullName || '—'} sub={bookings[0]?.tripName || ''} color="amber" isDarkMode={isDarkMode} />
                </div>

                {/* Search */}
                <div className="mb-6 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                  <input type="text" placeholder="Search by name, trip, email or phone..." value={bookingSearch} onChange={e => setBookingSearch(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-cyan-500 text-white text-sm placeholder-slate-500 transition" />
                </div>

                {/* Bookings List */}
                <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
                  <div className="px-6 py-4 border-b border-slate-800 bg-slate-950/40 flex items-center gap-4">
                    <button onClick={toggleSelectAll} className="flex items-center gap-2 cursor-pointer group">
                      <div className={`w-5 h-5 rounded flex items-center justify-center border transition-all ${allSelected ? 'bg-cyan-500 border-cyan-500' : someSelected ? 'bg-cyan-500/30 border-cyan-500' : 'border-slate-600 group-hover:border-cyan-400'}`}>
                        {allSelected ? <Check size={12} className="text-white" /> : someSelected ? <Minus size={12} className="text-cyan-300" /> : null}
                      </div>
                      <span className="text-xs text-slate-400 font-bold group-hover:text-white transition">{allSelected ? 'Deselect All' : 'Select All'}</span>
                    </button>
                    <span className="text-xs text-slate-600">|</span>
                    <span className="font-black text-xs uppercase tracking-widest text-slate-400">{filteredBookings.length} Result{filteredBookings.length !== 1 ? 's' : ''}</span>
                    {fetchingBookings && <Loader2 className="animate-spin text-cyan-400 w-4 h-4 ml-auto" />}
                  </div>

                  {fetchingBookings ? (
                    <div className="space-y-4 py-8 px-6">
                      {[1,2,3,4,5].map(i => <div key={i} className="bg-slate-800/40 rounded-2xl h-24 w-full animate-pulse" />)}
                    </div>
                  ) : filteredBookings.length === 0 ? (
                    <div className="text-center py-20"><BookOpen className="w-12 h-12 text-slate-700 mx-auto mb-4" /><h4 className="text-slate-400 font-bold text-lg">No bookings found</h4></div>
                  ) : (
                    <div className="divide-y divide-slate-800/60">
                      {filteredBookings.map(booking => {
                        const isSelected = selectedIds.has(booking._id);
                        return (
                          <div key={booking._id} className={`hover:bg-slate-800/20 transition ${isSelected ? 'bg-cyan-500/5 border-l-2 border-cyan-500' : ''}`}>
                            <div className="px-6 py-4 flex items-center gap-4">
                              <button onClick={() => toggleSelect(booking._id)} className="flex-shrink-0 cursor-pointer">
                                <div className={`w-5 h-5 rounded flex items-center justify-center border transition-all ${isSelected ? 'bg-cyan-500 border-cyan-500' : 'border-slate-600 hover:border-cyan-400'}`}>
                                  {isSelected && <Check size={12} className="text-white" />}
                                </div>
                              </button>
                              <div className="w-10 h-10 rounded-xl bg-[#00bcd4]/10 text-[#00bcd4] flex items-center justify-center font-black text-base flex-shrink-0">
                                {booking.fullName?.charAt(0).toUpperCase()}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
                                  <span className="font-bold text-white text-sm">{booking.fullName}</span>
                                  <span className="text-[10px] bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded-full font-bold">{booking.tripName}</span>
                                </div>
                                <div className="flex flex-wrap items-center gap-x-4 mt-1">
                                  <span className="text-xs text-slate-400 flex items-center gap-1"><Mail size={10} />{booking.email}</span>
                                  <span className="text-xs text-slate-400 flex items-center gap-1"><Phone size={10} />{booking.phone}</span>
                                  <span className="text-xs text-slate-400 flex items-center gap-1"><Calendar size={10} />{booking.travelDate}</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-3 flex-shrink-0">
                                <div className="text-right">
                                  <span className="font-black text-white text-sm">₹{parseFloat(booking.tripPrice || 0).toLocaleString('en-IN')}</span>
                                  <div className="mt-1"><StatusBadge status={booking.paymentStatus || 'Pending'} /></div>
                                </div>
                                {/* Status Dropdown */}
                                <select
                                  value={booking.paymentStatus || 'Pending'}
                                  onChange={e => handleUpdateBookingStatus(booking._id, e.target.value)}
                                  disabled={updatingStatusId === booking._id}
                                  className="bg-slate-800 border border-slate-700 text-slate-300 text-xs rounded-lg px-2 py-1.5 outline-none focus:border-cyan-500 cursor-pointer disabled:opacity-50"
                                >
                                  <option value="Pending">Pending</option>
                                  <option value="Paid">Paid</option>
                                  <option value="Failed">Failed</option>
                                </select>
                                <button onClick={() => setExpandedBooking(expandedBooking === booking._id ? null : booking._id)} className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition cursor-pointer">
                                  <ChevronDown size={14} className={`transition-transform ${expandedBooking === booking._id ? 'rotate-180' : ''}`} />
                                </button>
                                <button onClick={() => { setEditBookingData(booking); setIsEditBookingModalOpen(true); }} className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 transition cursor-pointer">
                                  <Edit size={14} />
                                </button>
                                <button onClick={() => setDeletingBookingId(booking._id)} className="p-2 rounded-xl bg-red-500/10 border border-red-500/10 text-red-400 hover:bg-red-500/20 transition cursor-pointer">
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </div>

                            {/* Expanded Detail */}
                            <AnimatePresence>
                              {expandedBooking === booking._id && (
                                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                                  <div className="px-6 pb-6 pt-2 bg-slate-950/30 border-t border-slate-800/60">
                                    <div className="flex flex-col lg:flex-row gap-6 mt-4">
                                      <div className="flex-shrink-0 flex justify-center lg:justify-start">
                                        <BookingCard booking={booking} />
                                      </div>
                                      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {[
                                          { icon: <MapPin size={14} className="text-cyan-400" />, label: 'Trip Location', value: booking.tripLocation },
                                          { icon: <DollarSign size={14} className="text-emerald-400" />, label: 'Amount Paid', value: `₹${parseFloat(booking.tripPrice || 0).toLocaleString('en-IN')}` },
                                          { icon: <Check size={14} className={booking.paymentStatus === 'Paid' ? "text-emerald-400" : "text-amber-400"} />, label: 'Payment Status', value: booking.paymentStatus || 'Pending' },
                                          { icon: <CreditCard size={14} className="text-blue-400" />, label: 'Payment ID', value: booking.paymentId || 'Manual/Old' },
                                          { icon: <Mail size={14} className="text-amber-400" />, label: 'Email', value: booking.email },
                                          { icon: <Phone size={14} className="text-purple-400" />, label: 'Phone', value: booking.phone },
                                          { icon: <Calendar size={14} className="text-rose-400" />, label: 'Travel Date', value: booking.travelDate },
                                          { icon: <Clock size={14} className="text-slate-400" />, label: 'Booked On', value: new Date(booking.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) },
                                        ].map((row, i) => (
                                          <div key={i} className="bg-slate-900 rounded-xl p-4 border border-slate-800 flex items-start gap-3">
                                            <div className="mt-0.5">{row.icon}</div>
                                            <div><p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{row.label}</p><p className="text-sm font-bold text-white mt-0.5">{row.value}</p></div>
                                          </div>
                                        ))}
                                        {booking.message && (
                                          <div className="sm:col-span-2 bg-slate-900 rounded-xl p-4 border border-slate-800">
                                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">Special Requirements</p>
                                            <p className="text-sm text-slate-300">{booking.message}</p>
                                          </div>
                                        )}
                                        <div className="sm:col-span-2 bg-slate-900 rounded-xl p-4 border border-slate-800">
                                          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">Booking ID</p>
                                          <p className="text-xs font-mono text-slate-400 break-all">{booking._id}</p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </>
            )}

            {/* ══════════ REVENUE TAB ══════════ */}
            {activeTab === 'revenue' && (
              <>
                <div className="mb-10">
                  <h1 className="text-3xl font-black tracking-tight text-white">Revenue & Booking Cards</h1>
                  <p className="text-gray-400 text-sm mt-1">Financial overview and visual booking cards.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                  <StatCard icon={<DollarSign size={22} />} label="Total Revenue" value={`₹${totalRevenue.toLocaleString('en-IN')}`} sub={`${bookings.length} bookings`} color="emerald" isDarkMode={isDarkMode} />
                  <StatCard icon={<TrendingUp size={22} />} label="Avg Per Booking" value={`₹${avgRevenue.toLocaleString('en-IN')}`} sub="average order value" color="cyan" isDarkMode={isDarkMode} />
                  <StatCard icon={<CreditCard size={22} />} label="Highest Booking" value={highestBooking ? `₹${parseFloat(highestBooking.tripPrice).toLocaleString('en-IN')}` : '—'} sub={highestBooking?.tripName || ''} color="amber" isDarkMode={isDarkMode} />
                  <StatCard icon={<Users size={22} />} label="Total Customers" value={bookings.length} sub="unique bookings" color="purple" isDarkMode={isDarkMode} />
                </div>

                {monthlyRevenue.length > 0 && (
                  <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl mb-10">
                    <h3 className="font-black text-sm uppercase tracking-wider text-slate-300 mb-8 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Monthly Revenue Trend
                    </h3>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                          data={monthlyRevenue.map(m => ({ name: m.label, revenue: m.value }))}
                          margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                        >
                          <defs>
                            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                          <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
                          <YAxis stroke="#64748b" fontSize={10} tickLine={false} tickFormatter={(val) => `₹${val/1000}k`} />
                          <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }} formatter={(val) => [`₹${val.toLocaleString('en-IN')}`, 'Revenue']} />
                          <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

                <div>
                  <h3 className="font-black text-sm uppercase tracking-wider text-slate-300 mb-6 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#00bcd4]" /> Booking Cards — All Customers
                  </h3>
                  {bookings.length === 0 ? (
                    <div className="text-center py-20 bg-slate-900/40 border border-slate-800 rounded-3xl">
                      <CreditCard className="w-12 h-12 text-slate-700 mx-auto mb-4" /><h4 className="text-slate-400 font-bold text-lg">No booking cards yet</h4>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                      {bookings.map(booking => (
                        <div key={booking._id} className="flex flex-col gap-3">
                          <BookingCard booking={booking} />
                          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex justify-between items-center">
                            <div>
                              <p className="text-xs font-bold text-white">{booking.email}</p>
                              <p className="text-[10px] text-slate-500">{new Date(booking.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                            </div>
                            <StatusBadge status={booking.paymentStatus || 'Pending'} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}

            {/* ══════════ CALLBACKS TAB ══════════ */}
            {activeTab === 'callbacks' && (
              <>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
                  <div>
                    <h1 className={`text-3xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Callback Requests</h1>
                    <p className="text-gray-400 text-sm mt-1">{callbacks.length} total leads · {pendingCallbacks} pending</p>
                  </div>
                  <button onClick={fetchCallbacks} className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2.5 rounded-xl font-bold text-sm transition cursor-pointer border border-slate-700">
                    <RefreshCw size={15} className={fetchingCallbacks ? 'animate-spin' : ''} /> Refresh
                  </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                  <StatCard icon={<PhoneCall size={20} />} label="Total Leads" value={callbacks.length} color="cyan" isDarkMode={isDarkMode} />
                  <StatCard icon={<AlertTriangle size={20} />} label="Pending" value={pendingCallbacks} sub="Need to call back" color="amber" isDarkMode={isDarkMode} />
                  <StatCard icon={<CheckCircle2 size={20} />} label="Called Back" value={callbacks.filter(c => c.status === 'Called').length} color="emerald" isDarkMode={isDarkMode} />
                </div>

                {/* Search */}
                <div className="mb-6 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                  <input type="text" placeholder="Search by name, phone or email..." value={callbackSearch} onChange={e => setCallbackSearch(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-cyan-500 text-white text-sm placeholder-slate-500 transition" />
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
                  {fetchingCallbacks ? (
                    <div className="py-20 text-center"><Loader2 className="animate-spin text-cyan-400 w-10 h-10 mx-auto mb-4" /></div>
                  ) : filteredCallbacks.length === 0 ? (
                    <div className="text-center py-20"><PhoneCall className="w-12 h-12 text-slate-700 mx-auto mb-4" /><h4 className="text-slate-400 font-bold text-lg">No callback requests</h4></div>
                  ) : (
                    <div className="overflow-x-auto pb-4">
                      <table className="w-full min-w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-800 text-[10px] text-gray-400 uppercase tracking-widest font-black bg-slate-950/40">
                            <th className="px-4 py-3">Name</th><th className="px-4 py-3">Phone</th>
                            <th className="px-4 py-3">Email</th><th className="px-4 py-3">Message</th>
                            <th className="px-4 py-3">Date</th><th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60 text-sm">
                          {filteredCallbacks.map(cb => (
                            <tr key={cb._id} className="hover:bg-slate-800/20 transition">
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-3">
                                  <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-black text-sm flex-shrink-0">
                                    {cb.name?.charAt(0).toUpperCase()}
                                  </div>
                                  <span className="font-bold text-white">{cb.name}</span>
                                </div>
                              </td>
                              <td className="px-4 py-3"><a href={`tel:${cb.phone}`} className="text-cyan-400 font-bold hover:underline flex items-center gap-1"><Phone size={12} />{cb.phone}</a></td>
                              <td className="px-4 py-3 text-slate-300 text-xs">{cb.email || '—'}</td>
                              <td className="px-4 py-3 text-slate-400 text-xs max-w-[150px] truncate">{cb.message || '—'}</td>
                              <td className="px-4 py-3 text-slate-400 text-xs whitespace-nowrap">{new Date(cb.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                              <td className="px-4 py-3"><StatusBadge status={cb.status || 'Pending'} /></td>
                              <td className="px-4 py-3 text-right">
                                <div className="flex justify-end gap-1.5 flex-wrap md:flex-nowrap">
                                  {cb.status !== 'Called' && (
                                    <button onClick={() => handleUpdateCallbackStatus(cb._id, 'Called')}
                                      className="px-2 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 text-xs font-bold transition cursor-pointer flex items-center gap-1 whitespace-nowrap">
                                      <PhoneCall size={11} /> Mark Called
                                    </button>
                                  )}
                                  {cb.status !== 'Closed' && (
                                    <button onClick={() => handleUpdateCallbackStatus(cb._id, 'Closed')}
                                      className="px-3 py-1.5 rounded-lg bg-slate-700 text-slate-300 hover:bg-slate-600 text-xs font-bold transition cursor-pointer flex items-center gap-1">
                                      <Check size={11} /> Close
                                    </button>
                                  )}
                                  {cb.status !== 'Pending' && (
                                    <button onClick={() => handleUpdateCallbackStatus(cb._id, 'Pending')}
                                      className="px-3 py-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 text-xs font-bold transition cursor-pointer">
                                      Reset
                                    </button>
                                  )}
                                  <button onClick={() => { setEditCallbackData(cb); setIsEditCallbackModalOpen(true); }} className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 transition cursor-pointer">
                                    <Edit size={13} />
                                  </button>
                                  <button onClick={() => setDeletingCallbackId(cb._id)} className="p-2 rounded-lg bg-red-500/10 border border-red-500/10 text-red-400 hover:bg-red-500/20 transition cursor-pointer">
                                    <Trash2 size={13} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* ══════════ ENQUIRIES TAB ══════════ */}
            {activeTab === 'enquiries' && (
              <>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
                  <div>
                    <h1 className={`text-3xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Enquiries</h1>
                    <p className="text-gray-400 text-sm mt-1">{enquiries.length} contact form submission{enquiries.length !== 1 ? 's' : ''}</p>
                  </div>
                  <button onClick={fetchEnquiries} className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2.5 rounded-xl font-bold text-sm transition cursor-pointer border border-slate-700">
                    <RefreshCw size={15} className={fetchingEnquiries ? 'animate-spin' : ''} /> Refresh
                  </button>
                </div>

                <div className="mb-6 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                  <input type="text" placeholder="Search by name, email or phone..." value={enquirySearch} onChange={e => setEnquirySearch(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-cyan-500 text-white text-sm placeholder-slate-500 transition" />
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
                  {fetchingEnquiries ? (
                    <div className="py-20 text-center"><Loader2 className="animate-spin text-cyan-400 w-10 h-10 mx-auto mb-4" /></div>
                  ) : filteredEnquiries.length === 0 ? (
                    <div className="text-center py-20"><MessageSquare className="w-12 h-12 text-slate-700 mx-auto mb-4" /><h4 className="text-slate-400 font-bold text-lg">No enquiries found</h4></div>
                  ) : (
                    <div className="overflow-x-auto pb-4">
                      <table className="w-full min-w-[800px] text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-800 text-[10px] text-gray-400 uppercase tracking-widest font-black bg-slate-950/40">
                            <th className="px-6 py-4">Contact</th><th className="px-6 py-4">Company</th>
                            <th className="px-6 py-4">Message</th><th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60 text-sm">
                          {filteredEnquiries.map(enq => (
                            <tr key={enq._id} className="hover:bg-slate-800/20 transition">
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                  <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center font-black text-sm flex-shrink-0">
                                    {enq.name?.charAt(0).toUpperCase()}
                                  </div>
                                  <div>
                                    <p className="font-bold text-white">{enq.name}</p>
                                    <p className="text-xs text-slate-400 flex items-center gap-1"><Mail size={9} />{enq.email}</p>
                                    <p className="text-xs text-slate-400 flex items-center gap-1"><Phone size={9} />{enq.phone}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 text-slate-300 text-xs">{enq.company || '—'}</td>
                              <td className="px-6 py-4 text-slate-400 text-xs max-w-[250px]">
                                <p className="line-clamp-2">{enq.message || '—'}</p>
                              </td>
                              <td className="px-6 py-4 text-slate-400 text-xs whitespace-nowrap">{new Date(enq.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                              <td className="px-6 py-4 text-right">
                                <div className="flex justify-end gap-2">
                                  <a href={`mailto:${enq.email}`} className="px-3 py-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/20 text-xs font-bold transition cursor-pointer flex items-center gap-1">
                                    <Mail size={11} /> Email
                                  </a>
                                  {enq.phone && (() => {
                                    const cleanPhone = enq.phone.replace(/\D/g, '');
                                    const formattedPhone = cleanPhone.length === 10 ? '91' + cleanPhone : cleanPhone;
                                    const waText = encodeURIComponent(`Hi ${enq.name || ''}, thank you for contacting us regarding your travel query. How can we assist you?`);
                                    return (
                                      <a href={`https://wa.me/${formattedPhone}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 text-xs font-bold transition cursor-pointer flex items-center gap-1">
                                        <MessageSquare size={11} /> WhatsApp
                                      </a>
                                    );
                                  })()}
                                  <button onClick={() => setDeletingEnquiryId(enq._id)} className="p-2 rounded-lg bg-red-500/10 border border-red-500/10 text-red-400 hover:bg-red-500/20 transition cursor-pointer">
                                    <Trash2 size={13} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* ══════════ USERS TAB ══════════ */}
            {activeTab === 'users' && (
              <>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
                  <div>
                    <h1 className={`text-3xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>User Management</h1>
                    <p className="text-gray-400 text-sm mt-1">{users.length} registered user{users.length !== 1 ? 's' : ''}</p>
                  </div>
                  <button onClick={fetchUsers} className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2.5 rounded-xl font-bold text-sm transition cursor-pointer border border-slate-700">
                    <RefreshCw size={15} className={fetchingUsers ? 'animate-spin' : ''} /> Refresh
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                  <StatCard icon={<Users size={20} />} label="Total Users" value={users.length} color="cyan" isDarkMode={isDarkMode} />
                  <StatCard icon={<Shield size={20} />} label="Admins" value={users.filter(u => u.role === 'admin').length} color="amber" isDarkMode={isDarkMode} />
                  <StatCard icon={<UserCheck size={20} />} label="Regular Users" value={users.filter(u => u.role === 'user').length} color="emerald" isDarkMode={isDarkMode} />
                </div>

                <div className="mb-6 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                  <input type="text" placeholder="Search by name or email..." value={userSearch} onChange={e => setUserSearch(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-cyan-500 text-white text-sm placeholder-slate-500 transition" />
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
                  {fetchingUsers ? (
                    <div className="py-20 text-center"><Loader2 className="animate-spin text-cyan-400 w-10 h-10 mx-auto mb-4" /></div>
                  ) : filteredUsers.length === 0 ? (
                    <div className="text-center py-20"><Users className="w-12 h-12 text-slate-700 mx-auto mb-4" /><h4 className="text-slate-400 font-bold text-lg">No users found</h4></div>
                  ) : (
                    <div className="overflow-x-auto min-h-[180px] pb-4">
                      <table className="w-full min-w-[800px] text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-800 text-[10px] text-gray-400 uppercase tracking-widest font-black bg-slate-950/40">
                            <th className="px-4 py-3.5">User</th><th className="px-4 py-3.5">Role</th>
                            <th className="px-4 py-3.5">Joined</th><th className="px-4 py-3.5 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60 text-sm">
                          {filteredUsers.map(user => {
                            const isSelf = user.email === adminUser?.email;
                            return (
                              <tr key={user._id} className={`hover:bg-slate-800/20 transition ${isSelf ? 'bg-cyan-500/5' : ''}`}>
                                <td className="px-4 py-3">
                                  <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm flex-shrink-0 ${user.role === 'admin' ? 'bg-amber-500/10 text-amber-400' : 'bg-cyan-500/10 text-cyan-400'}`}>
                                      {user.name?.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                      <p className="font-bold text-white flex items-center gap-2">
                                        {user.name}
                                        {isSelf && <span className="text-[9px] bg-cyan-500/20 text-cyan-400 px-1.5 py-0.5 rounded-full font-bold">YOU</span>}
                                      </p>
                                      <p className="text-xs text-slate-400">{user.email}</p>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-4 py-3">
                                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${user.role === 'admin' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-slate-700 text-slate-300'}`}>
                                    {user.role === 'admin' ? <Shield size={10} /> : <UserCheck size={10} />}
                                    {user.role}
                                  </span>
                                </td>
                                <td className="px-4 py-3 text-slate-400 text-xs">{new Date(user.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                                <td className="px-4 py-3 text-right">
                                  {!isSelf && (
                                    <div className="flex justify-end gap-2 flex-wrap items-center">
                                      {/* Edit user details — always available */}
                                      <button onClick={() => { setEditUserData(user); setIsEditUserModalOpen(true); }} 
                                        className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 transition cursor-pointer">
                                        <Edit size={13} />
                                      </button>

                                      {/* Block/Unblock — admins can only block regular users, not other admins/superadmins */}
                                      {(user.role !== 'admin' && user.role !== 'superadmin') && (
                                        user.isBlocked ? (
                                          <button onClick={() => handleUpdateUserStatus(user._id, false)}
                                            className="px-2.5 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 text-xs font-bold transition cursor-pointer">
                                            🔓 Unblock
                                          </button>
                                        ) : (
                                          <button onClick={() => handleUpdateUserStatus(user._id, true)}
                                            className="px-2.5 py-1.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 text-xs font-bold transition cursor-pointer">
                                            🔒 Block
                                          </button>
                                        )
                                      )}

                                      {/* Role change buttons — hidden for regular admins (superadmin-only) */}
                                      {/* Make Admin / Remove Admin buttons intentionally removed from Admin panel */}
                                      
                                      {/* Delete — admins can only delete regular users, not other admins/superadmins */}
                                      {(user.role !== 'admin' && user.role !== 'superadmin') && (
                                        <button onClick={() => setDeletingUserId(user._id)} className="p-2 rounded-lg bg-red-500/10 border border-red-500/10 text-red-400 hover:bg-red-500/20 transition cursor-pointer">
                                          <Trash2 size={13} />
                                        </button>
                                      )}

                                      {/* Badge for admin/superadmin users to explain restricted actions */}
                                      {(user.role === 'admin' || user.role === 'superadmin') && (
                                        <span className="text-[9px] bg-amber-500/10 text-amber-400 px-2 py-1 rounded-full font-bold border border-amber-500/20">
                                          🔐 Super Admin Only
                                        </span>
                                      )}
                                    </div>
                                  )}
                                  {isSelf && <span className="text-[10px] text-slate-600 font-bold">— Current Admin —</span>}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* ══════════ BLOGS TAB ══════════ */}
            {activeTab === 'blogs' && (
              <>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
                  <div>
                    <h1 className={`text-3xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Blog Manager</h1>
                    <p className="text-gray-400 text-sm mt-1">{blogs.length} articles published</p>
                  </div>
                  <button onClick={() => { setEditingBlogId(null); setNewBlog({ title: '', content: '', author: 'Admin', image: '', category: 'Travel' }); setIsAddBlogModalOpen(true); }}
                    className="bg-[#00bcd4] hover:bg-[#00acc1] text-white px-5 py-3 rounded-xl font-black flex items-center gap-2 shadow-lg shadow-[#00bcd4]/20 transition-all hover:-translate-y-0.5 cursor-pointer text-sm">
                    <Plus size={18} /> WRITE NEW ARTICLE
                  </button>
                </div>

                <div className="mb-6 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                  <input type="text" placeholder="Search blogs..." value={blogSearch} onChange={e => setBlogSearch(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-cyan-500 text-white text-sm placeholder-slate-500 transition" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredBlogs.map(blog => (
                    <div key={blog._id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-slate-700 transition">
                      <div>
                        {blog.image && <img src={blog.image} alt={blog.title} className="w-full h-40 object-cover rounded-xl mb-4 border border-slate-800" />}
                        <span className="text-[10px] bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">{blog.category}</span>
                        <h3 className="text-lg font-black text-white mt-2 line-clamp-1">{blog.title}</h3>
                        <p className="text-slate-400 text-xs mt-1 line-clamp-3">{blog.content}</p>
                      </div>
                      <div className="flex justify-between items-center mt-5 pt-3 border-t border-slate-800/60">
                        <span className="text-[10px] text-slate-500 font-bold">By {blog.author}</span>
                        <div className="flex gap-2">
                          <button onClick={() => { setEditingBlogId(blog._id); setNewBlog(blog); setIsAddBlogModalOpen(true); }} className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/10 text-amber-400 hover:bg-amber-500/20 transition cursor-pointer"><Edit size={13} /></button>
                          <button onClick={() => setDeletingBlogId(blog._id)} className="p-2 rounded-lg bg-red-500/10 border border-red-500/10 text-red-400 hover:bg-red-500/20 transition cursor-pointer"><Trash2 size={13} /></button>
                        </div>
                      </div>
                    </div>
                  ))}
                  {filteredBlogs.length === 0 && <div className="col-span-full py-16 text-center text-slate-500">No blog posts found.</div>}
                </div>
              </>
            )}

            {/* ══════════ EVENTS TAB ══════════ */}
            {activeTab === 'events' && (
              <>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
                  <div>
                    <h1 className={`text-3xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Event Manager</h1>
                    <p className="text-gray-400 text-sm mt-1">{events.length} listed events</p>
                  </div>
                  <button onClick={() => { setEditingEventId(null); setNewEvent({ title: '', description: '', date: '', location: '', price: '', image: '', category: 'Cultural' }); setIsAddEventModalOpen(true); }}
                    className="bg-[#00bcd4] hover:bg-[#00acc1] text-white px-5 py-3 rounded-xl font-black flex items-center gap-2 shadow-lg shadow-[#00bcd4]/20 transition-all hover:-translate-y-0.5 cursor-pointer text-sm">
                    <Plus size={18} /> CREATE NEW EVENT
                  </button>
                </div>

                <div className="mb-6 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                  <input type="text" placeholder="Search events..." value={eventSearch} onChange={e => setEventSearch(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-cyan-500 text-white text-sm placeholder-slate-500 transition" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredEvents.map(ev => (
                    <div key={ev._id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-slate-700 transition">
                      <div>
                        {ev.image && <img src={ev.image} alt={ev.title} className="w-full h-40 object-cover rounded-xl mb-4 border border-slate-800" />}
                        <div className="flex justify-between items-center text-[10px] text-slate-400 mb-2">
                          <span>📍 {ev.location}</span>
                          <span>📅 {ev.date}</span>
                        </div>
                        <h3 className="text-lg font-black text-white line-clamp-1">{ev.title}</h3>
                        <p className="text-slate-400 text-xs mt-1 line-clamp-2">{ev.description}</p>
                      </div>
                      <div className="flex justify-between items-center mt-5 pt-3 border-t border-slate-800/60">
                        <span className="text-sm font-black text-cyan-400">₹{ev.price || 'Free'}</span>
                        <div className="flex gap-2">
                          <button onClick={() => { setEditingEventId(ev._id); setNewEvent(ev); setIsAddEventModalOpen(true); }} className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/10 text-amber-400 hover:bg-amber-500/20 transition cursor-pointer"><Edit size={13} /></button>
                          <button onClick={() => setDeletingEventId(ev._id)} className="p-2 rounded-lg bg-red-500/10 border border-red-500/10 text-red-400 hover:bg-red-500/20 transition cursor-pointer"><Trash2 size={13} /></button>
                        </div>
                      </div>
                    </div>
                  ))}
                  {filteredEvents.length === 0 && <div className="col-span-full py-16 text-center text-slate-500">No events found.</div>}
                </div>
              </>
            )}

            {/* ══════════ BANNERS TAB ══════════ */}
            {activeTab === 'banners' && (
              <>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
                  <div>
                    <h1 className={`text-3xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Homepage Banners</h1>
                    <p className="text-gray-400 text-sm mt-1">{banners.length} promotional layouts</p>
                  </div>
                  <button onClick={() => { setEditingBannerId(null); setNewBanner({ title: '', subtitle: '', imageUrl: '', link: '', active: true }); setIsAddBannerModalOpen(true); }}
                    className="bg-[#00bcd4] hover:bg-[#00acc1] text-white px-5 py-3 rounded-xl font-black flex items-center gap-2 shadow-lg shadow-[#00bcd4]/20 transition-all hover:-translate-y-0.5 cursor-pointer text-sm">
                    <Plus size={18} /> UPLOAD NEW BANNER
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {banners.map(b => (
                    <div key={b._id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-slate-700 transition">
                      <div>
                        {b.imageUrl && <img src={b.imageUrl} alt={b.title} className="w-full h-44 object-cover rounded-xl mb-4 border border-slate-800" />}
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-lg font-black text-white">{b.title}</h3>
                            <p className="text-slate-400 text-xs mt-0.5">{b.subtitle}</p>
                          </div>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${b.active ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                            {b.active ? 'Active' : 'Disabled'}
                          </span>
                        </div>
                      </div>
                      <div className="flex justify-end gap-2 mt-5 pt-3 border-t border-slate-800/60">
                        <button onClick={() => { setEditingBannerId(b._id); setNewBanner(b); setIsAddBannerModalOpen(true); }} className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/10 text-amber-400 hover:bg-amber-500/20 transition cursor-pointer"><Edit size={13} /></button>
                        <button onClick={() => setDeletingBannerId(b._id)} className="p-2 rounded-lg bg-red-500/10 border border-red-500/10 text-red-400 hover:bg-red-500/20 transition cursor-pointer"><Trash2 size={13} /></button>
                      </div>
                    </div>
                  ))}
                  {banners.length === 0 && <div className="col-span-full py-16 text-center text-slate-500">No active banners.</div>}
                </div>
              </>
            )}

            {/* ══════════ SUPPORT TICKETS TAB ══════════ */}
            {activeTab === 'tickets' && (
              <>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
                  <div>
                    <h1 className={`text-3xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Support Center</h1>
                    <p className="text-gray-400 text-sm mt-1">{tickets.length} support requests</p>
                  </div>
                  <button onClick={fetchTickets} className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2.5 rounded-xl font-bold text-sm transition cursor-pointer border border-slate-700">
                    <RefreshCw size={15} /> Refresh
                  </button>
                </div>

                <div className="mb-6 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                  <input type="text" placeholder="Search support tickets by user or subject..." value={ticketSearch} onChange={e => setTicketSearch(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-cyan-500 text-white text-sm placeholder-slate-500 transition" />
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl space-y-4 p-6">
                  {filteredTickets.map(t => (
                    <div key={t._id} className="bg-slate-950/40 border border-slate-800/80 rounded-2xl p-5 hover:border-slate-800 transition">
                      <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
                        <div>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${t.status === 'Open' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : t.status === 'In Progress' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'}`}>
                            {t.status}
                          </span>
                          <h3 className="text-base font-black text-white mt-2">{t.subject}</h3>
                          <p className="text-xs text-slate-400 mt-1">Requested by: <span className="font-bold text-cyan-400">{t.user?.name}</span> ({t.user?.email})</p>
                        </div>
                        <div className="flex gap-2">
                          <select value={t.status} onChange={e => handleUpdateTicketStatus(t._id, e.target.value)}
                            className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-xl px-2.5 py-1.5 focus:border-cyan-500 outline-none">
                            <option value="Open">Open</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Resolved">Resolved</option>
                          </select>
                          <button onClick={() => setDeletingTicketId(t._id)} className="p-2 rounded-xl bg-red-500/10 border border-red-500/10 text-red-400 hover:bg-red-500/20 transition cursor-pointer">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>

                      <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-800/60 mb-4">
                        <p className="text-xs font-bold text-slate-300">Message:</p>
                        <p className="text-xs text-slate-400 mt-1">{t.message}</p>
                      </div>

                      {t.replies?.length > 0 && (
                        <div className="space-y-3 mb-4 pl-4 border-l border-slate-800">
                          {t.replies.map((rep, idx) => (
                            <div key={idx} className={`p-3 rounded-xl text-xs ${rep.sender === 'Admin' ? 'bg-cyan-950/20 border border-cyan-500/10 text-cyan-200' : 'bg-slate-900 border border-slate-800 text-slate-300'}`}>
                              <p className="font-bold text-[10px] uppercase tracking-wider">{rep.sender}</p>
                              <p className="mt-1">{rep.message}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Type reply message..."
                          value={replyText[t._id] || ''}
                          onChange={e => {
                            const val = e.target.value;
                            setReplyText(prev => ({ ...prev, [t._id]: val }));
                          }}
                          onKeyDown={e => { if (e.key === 'Enter' && !submittingReply[t._id]) handleReplyToTicketSubmit(t._id); }}
                          className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 outline-none focus:border-cyan-500 text-xs text-white placeholder-slate-500"
                        />
                        <button
                          onClick={() => handleReplyToTicketSubmit(t._id)}
                          disabled={submittingReply[t._id] || !replyText[t._id]?.trim()}
                          className="bg-cyan-500 hover:bg-cyan-400 text-white font-bold px-4 py-2 rounded-xl text-xs transition disabled:opacity-50 cursor-pointer"
                        >
                          {submittingReply[t._id] ? 'Sending...' : 'Reply'}
                        </button>
                      </div>
                    </div>
                  ))}
                  {filteredTickets.length === 0 && <div className="text-center py-12 text-slate-500">No support tickets found.</div>}
                </div>
              </>
            )}


          </>
        ) : (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <ShieldCheck className="w-16 h-16 text-slate-700 mb-4" />
            <h2 className="text-white font-black text-2xl">Access Restricted</h2>
            <p className="text-slate-400 mt-2">You need admin privileges to view this panel.</p>
          </div>
        )}
      </main>

      {/* ══════════ ADD / EDIT TRIP MODAL ══════════ */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4">
            <style>{`
              .no-scrollbar::-webkit-scrollbar {
                display: none !important;
              }
              .no-scrollbar {
                -ms-overflow-style: none !important;
                scrollbar-width: none !important;
              }
            `}</style>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsAddModalOpen(false)} className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-0" />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} 
              className={`w-full max-w-xl rounded-2xl md:rounded-3xl shadow-2xl relative z-10 max-h-[85vh] md:max-h-[90vh] flex flex-col overflow-hidden border transition-colors duration-300 ${isDarkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-800'}`}>
              
              <form onSubmit={handleAddTrip} className="flex flex-col h-full overflow-hidden">
                {/* Modal Header */}
                <div className={`px-5 py-3.5 flex items-center justify-between flex-shrink-0 border-b transition-colors duration-300 ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <h3 className={`font-black text-base md:text-lg ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>{editingTripId ? 'Edit Expedition' : 'Add New Expedition'}</h3>
                  <button type="button" onClick={() => setIsAddModalOpen(false)} className={`p-1.5 rounded-lg transition cursor-pointer ${isDarkMode ? 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700' : 'bg-slate-200/60 text-slate-500 hover:text-slate-800 hover:bg-slate-200'}`}><X size={16} /></button>
                </div>
                
                {/* Modal Scrollable Body */}
                <div className="p-5 md:p-6 space-y-4 overflow-y-auto flex-1 no-scrollbar">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {[{ label: 'Trip Title', key: 'title', placeholder: 'e.g. Leh Ladakh Adventure' },
                      { label: 'Location', key: 'location', placeholder: 'Search destination page...' },
                      { label: 'Price (₹)', key: 'price', placeholder: 'e.g. 25000', type: 'number' },
                      { label: 'Duration', key: 'duration', placeholder: 'e.g. 7 Days / 6 Nights' }
                    ].map(field => {
                      if (field.key === 'location') {
                        const locOptions = ["Europe", "Thailand", "Bali", "Vietnam", "Dubai", "Singapore", "Manali", "Ladakh", "Sikkim", "Goa", "Rajasthan", "Kerala", "Spiti Expedition", "Meghalaya Adventure", "Kashmir Summer"];
                        const query = (newTrip.location || '').toLowerCase().trim();
                        const filteredOptions = locOptions.filter(opt => opt.toLowerCase().includes(query));

                        return (
                          <div key={field.key} className="relative">
                            <label className={`text-[10px] font-bold uppercase tracking-wider block mb-1.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{field.label}</label>
                            <input
                              type="text"
                              value={newTrip.location || ''}
                              onChange={e => {
                                setNewTrip({ ...newTrip, location: e.target.value });
                                setShowLocSuggestions(true);
                              }}
                              onFocus={() => setShowLocSuggestions(true)}
                              onBlur={() => setTimeout(() => setShowLocSuggestions(false), 200)}
                              placeholder={field.placeholder}
                              required
                              className={`w-full border rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-xs md:text-sm transition ${isDarkMode ? 'bg-[#1e293b] border-slate-700 text-white placeholder-slate-500' : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'}`}
                            />
                            {showLocSuggestions && (
                              <div className={`absolute top-[105%] left-0 w-full border rounded-xl shadow-2xl overflow-hidden py-1 z-50 max-h-40 overflow-y-auto no-scrollbar ${isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>
                                {filteredOptions.length > 0 ? (
                                  filteredOptions.map(opt => (
                                    <div
                                      key={opt}
                                      onMouseDown={() => {
                                        setNewTrip({ ...newTrip, location: opt });
                                        setShowLocSuggestions(false);
                                      }}
                                      className={`px-3.5 py-2 text-xs font-bold cursor-pointer transition-colors flex items-center gap-1.5 ${isDarkMode ? 'hover:bg-cyan-500/20 text-white' : 'hover:bg-cyan-500/10 text-slate-800'}`}
                                    >
                                      <span className="text-cyan-400">📍</span> {opt}
                                    </div>
                                  ))
                                ) : (
                                  <div className="px-3.5 py-2 text-slate-500 text-xs italic">No matching pages</div>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      }

                      return (
                        <div key={field.key}>
                          <label className={`text-[10px] font-bold uppercase tracking-wider block mb-1.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{field.label}</label>
                          <input
                            type={field.type || 'text'}
                            value={newTrip[field.key] || ''}
                            onChange={e => setNewTrip({ ...newTrip, [field.key]: e.target.value })}
                            placeholder={field.placeholder}
                            required
                            className={`w-full border rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-xs md:text-sm transition ${isDarkMode ? 'bg-[#1e293b] border-slate-700 text-white placeholder-slate-500' : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'}`}
                          />
                        </div>
                      );
                    })}
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className={`text-[10px] font-bold uppercase tracking-wider block mb-1.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Category</label>
                      <input
                        type="text"
                        list="categories-list"
                        value={newTrip.category || ''}
                        onChange={e => setNewTrip({ ...newTrip, category: e.target.value })}
                        placeholder="Select or type category..."
                        required
                        className={`w-full border rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-xs md:text-sm transition ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500' : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'}`}
                      />
                      <datalist id="categories-list">
                        <option value="Weekend" />
                        <option value="Himalayan" />
                        <option value="International" />
                        <option value="Upcoming" />
                        <option value="Luxury" />
                        <option value="Adventure" />
                        <option value="Family" />
                        <option value="Nature" />
                        <option value="Leisure" />
                        <option value="City" />
                        <option value="Cultural" />
                        <option value="Heritage" />
                        <option value="Relaxation" />
                        <option value="Culture" />
                      </datalist>
                    </div>
                    <div>
                      <label className={`text-[10px] font-bold uppercase tracking-wider block mb-1.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Image URL</label>
                      <input type="url" value={newTrip.image || ''} onChange={e => setNewTrip({ ...newTrip, image: e.target.value })} placeholder="https://..."
                        className={`w-full border rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-xs md:text-sm placeholder-slate-500 transition ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'}`} />
                    </div>
                  </div>
                  
                  <div>
                    <label className={`text-[10px] font-bold uppercase tracking-wider block mb-1.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Description</label>
                    <textarea rows={2.5} value={newTrip.description || ''} onChange={e => setNewTrip({ ...newTrip, description: e.target.value })} placeholder="Describe this expedition..."
                      className={`w-full border rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-xs md:text-sm placeholder-slate-500 transition resize-none ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'}`} />
                  </div>

                  {/* Itinerary */}
                  <div className={`border-t pt-4 ${isDarkMode ? 'border-slate-800/60' : 'border-slate-200'}`}>
                    <label className={`text-[10px] font-bold uppercase tracking-wider block mb-2.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Itinerary ({newTrip.itinerary?.length || 0} days)</label>
                    
                    {newTrip.itinerary && newTrip.itinerary.length > 0 && (
                      <div className="space-y-1.5 mb-3 max-h-40 overflow-y-auto pr-1 no-scrollbar">
                        {newTrip.itinerary.map((day, i) => (
                          <div key={i} className={`flex items-center gap-2 rounded-lg px-3 py-1.5 border ${isDarkMode ? 'bg-slate-800/40 border-slate-800/50' : 'bg-slate-50 border-slate-200'}`}>
                            <span className={`text-[9px] font-black w-10 flex-shrink-0 ${isDarkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>DAY {day.day}</span>
                            <div className="flex-1 min-w-0">
                              <p className={`text-xs font-bold truncate ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>{day.title}</p>
                              <p className={`text-[10px] truncate ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{day.details}</p>
                            </div>
                            <button type="button" onClick={() => removeItineraryDay(i)} className="text-red-400 hover:text-red-300 cursor-pointer flex-shrink-0 p-1"><X size={12} /></button>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input value={itineraryDay.title || ''} onChange={e => setItineraryDay({ ...itineraryDay, title: e.target.value })} placeholder="Day title..."
                        className={`border rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-xs placeholder-slate-500 transition ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'}`} />
                      <input value={itineraryDay.details || ''} onChange={e => setItineraryDay({ ...itineraryDay, details: e.target.value })} placeholder="Details..."
                        className={`border rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-xs placeholder-slate-500 transition ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'}`} />
                      <button type="button" onClick={addItineraryDay}
                        className={`border rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5 ${isDarkMode ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/20' : 'bg-cyan-500/5 border-cyan-500/20 text-cyan-600 hover:bg-cyan-500/10'}`}>
                        <Plus size={12} /> Add Day
                      </button>
                    </div>
                  </div>
                </div>

                {/* Modal Footer / Sticky Action Buttons */}
                <div className={`border-t px-5 py-4 flex flex-col gap-3 flex-shrink-0 transition-colors duration-300 ${isDarkMode ? 'bg-slate-950/40 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  {addError && <p className="text-red-400 text-[11px] font-bold bg-red-500/10 border border-red-500/20 rounded-xl px-3 py-2">{addError}</p>}
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setIsAddModalOpen(false)}
                      className={`flex-1 py-2.5 font-bold rounded-xl text-xs md:text-sm border transition cursor-pointer ${isDarkMode ? 'bg-slate-800 text-gray-300 border-slate-700/50 hover:bg-slate-700/80' : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'}`}>Cancel</button>
                    <button type="submit" disabled={submittingTrip}
                      className="flex-1 py-2.5 bg-[#00bcd4] hover:bg-[#00acc1] text-white font-black rounded-xl text-xs md:text-sm transition cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50">
                      {submittingTrip ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />}
                      {submittingTrip ? 'Saving...' : editingTripId ? 'Update Trip' : 'Add Trip'}
                    </button>
                  </div>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ══════════ ADD / EDIT UPCOMING TRIP MODAL ══════════ */}
      <AnimatePresence>
        {isAddUpcomingModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsAddUpcomingModalOpen(false)} className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-0" />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} 
              className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-2xl p-5 shadow-2xl relative z-10 max-h-[90vh] overflow-y-auto no-scrollbar">
              
              <form onSubmit={async (e) => {
                await handleAddTrip(e);
                if (!addError) setIsAddUpcomingModalOpen(false);
              }} className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-slate-800">
                  <h3 className="font-black text-white text-base">{editingTripId ? 'Edit Upcoming Expedition' : 'Add Upcoming Expedition'}</h3>
                  <button type="button" onClick={() => setIsAddUpcomingModalOpen(false)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"><X size={15} /></button>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">TITLE</label>
                    <input type="text" value={newTrip.title || ''} onChange={e => setNewTrip({ ...newTrip, title: e.target.value })} required
                      className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">LOCATION</label>
                    <input type="text" value={newTrip.location || ''} onChange={e => setNewTrip({ ...newTrip, location: e.target.value })} required
                      className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">DURATION</label>
                    <input type="text" value={newTrip.duration || ''} onChange={e => setNewTrip({ ...newTrip, duration: e.target.value })} required
                      className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">MONTH (e.g. MAY '26)</label>
                    <input type="text" value={newTrip.month || ''} onChange={e => setNewTrip({ ...newTrip, month: e.target.value })} required
                      className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">DATES (e.g. 12 May)</label>
                    <input type="text" value={newTrip.dates || ''} onChange={e => setNewTrip({ ...newTrip, dates: e.target.value })} required
                      className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">PRICE (₹)</label>
                    <input type="number" value={newTrip.price || ''} onChange={e => setNewTrip({ ...newTrip, price: e.target.value })} required
                      className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">RATING (e.g. 4.8)</label>
                    <input type="text" value={newTrip.rating || ''} onChange={e => setNewTrip({ ...newTrip, rating: e.target.value })} required
                      className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">CATEGORY</label>
                    <input type="text" list="categories-list" value={newTrip.category || ''} onChange={e => setNewTrip({ ...newTrip, category: e.target.value })} required
                      className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" placeholder="Select or type category..." />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">IMAGE URL</label>
                  <input type="url" value={newTrip.image || ''} onChange={e => setNewTrip({ ...newTrip, image: e.target.value })}
                    className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                </div>
                
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">DESCRIPTION</label>
                  <textarea rows={4} value={newTrip.description || ''} onChange={e => setNewTrip({ ...newTrip, description: e.target.value })}
                    className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm resize-none" />
                </div>

                {addError && <p className="text-red-400 text-xs font-bold bg-red-500/10 border border-red-500/20 rounded-xl px-3 py-2 mt-2">{addError}</p>}
                
                <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
                  <button type="button" onClick={() => setIsAddUpcomingModalOpen(false)} className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:bg-slate-800">Cancel</button>
                  <button type="submit" disabled={submittingTrip} className="bg-[#00bcd4] hover:bg-[#00acc1] text-white px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5">
                    {submittingTrip ? <Loader2 size={13} className="animate-spin" /> : null} {editingTripId ? 'Save' : 'Publish'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ══════════ CONFIRM DIALOGS ══════════ */}
      {/* Delete Trip */}
      <AnimatePresence>
        {deletingTripId && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDeletingTripId(null)} className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-0" />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-[2rem] p-6 shadow-2xl relative z-10">
              <div className="flex items-center justify-center w-14 h-14 bg-red-500/10 text-red-400 rounded-full mx-auto mb-4 border border-red-500/20"><AlertCircle size={28} /></div>
              <h3 className="text-center text-white font-black text-lg">Delete Trip?</h3>
              <p className="text-center text-gray-400 text-xs mt-2">This trip will be permanently removed from the catalog.</p>
              <div className="grid grid-cols-2 gap-3 mt-6">
                <button onClick={() => setDeletingTripId(null)} className="py-3 bg-slate-800 text-gray-300 font-bold rounded-xl text-sm border border-slate-700/50 hover:bg-slate-700/80 transition cursor-pointer">Cancel</button>
                <button onClick={() => handleDeleteTrip(deletingTripId)} className="py-3 bg-red-600 hover:bg-red-500 text-white font-black rounded-xl text-sm transition cursor-pointer">Confirm Delete</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Booking */}
      <AnimatePresence>
        {deletingBookingId && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDeletingBookingId(null)} className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-0" />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-[2rem] p-6 shadow-2xl relative z-10">
              <div className="flex items-center justify-center w-14 h-14 bg-red-500/10 text-red-400 rounded-full mx-auto mb-4 border border-red-500/20"><AlertCircle size={28} /></div>
              <h3 className="text-center text-white font-black text-lg">Delete Booking?</h3>
              <p className="text-center text-gray-400 text-xs mt-2">This booking record will be permanently deleted.</p>
              <div className="grid grid-cols-2 gap-3 mt-6">
                <button onClick={() => setDeletingBookingId(null)} className="py-3 bg-slate-800 text-gray-300 font-bold rounded-xl text-sm border border-slate-700/50 hover:bg-slate-700/80 transition cursor-pointer">Cancel</button>
                <button onClick={() => handleDeleteBooking(deletingBookingId)} className="py-3 bg-red-600 hover:bg-red-500 text-white font-black rounded-xl text-sm transition cursor-pointer">Confirm Delete</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Callback */}
      <AnimatePresence>
        {deletingCallbackId && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDeletingCallbackId(null)} className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-0" />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-[2rem] p-6 shadow-2xl relative z-10">
              <div className="flex items-center justify-center w-14 h-14 bg-red-500/10 text-red-400 rounded-full mx-auto mb-4 border border-red-500/20"><AlertCircle size={28} /></div>
              <h3 className="text-center text-white font-black text-lg">Delete Callback?</h3>
              <p className="text-center text-gray-400 text-xs mt-2">This lead will be permanently removed.</p>
              <div className="grid grid-cols-2 gap-3 mt-6">
                <button onClick={() => setDeletingCallbackId(null)} className="py-3 bg-slate-800 text-gray-300 font-bold rounded-xl text-sm border border-slate-700/50 hover:bg-slate-700/80 transition cursor-pointer">Cancel</button>
                <button onClick={() => handleDeleteCallback(deletingCallbackId)} className="py-3 bg-red-600 hover:bg-red-500 text-white font-black rounded-xl text-sm transition cursor-pointer">Confirm Delete</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Enquiry */}
      <AnimatePresence>
        {deletingEnquiryId && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDeletingEnquiryId(null)} className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-0" />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-[2rem] p-6 shadow-2xl relative z-10">
              <div className="flex items-center justify-center w-14 h-14 bg-red-500/10 text-red-400 rounded-full mx-auto mb-4 border border-red-500/20"><AlertCircle size={28} /></div>
              <h3 className="text-center text-white font-black text-lg">Delete Enquiry?</h3>
              <p className="text-center text-gray-400 text-xs mt-2">This enquiry will be permanently deleted.</p>
              <div className="grid grid-cols-2 gap-3 mt-6">
                <button onClick={() => setDeletingEnquiryId(null)} className="py-3 bg-slate-800 text-gray-300 font-bold rounded-xl text-sm border border-slate-700/50 hover:bg-slate-700/80 transition cursor-pointer">Cancel</button>
                <button onClick={() => handleDeleteEnquiry(deletingEnquiryId)} className="py-3 bg-red-600 hover:bg-red-500 text-white font-black rounded-xl text-sm transition cursor-pointer">Confirm Delete</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete User */}
      <AnimatePresence>
        {deletingUserId && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDeletingUserId(null)} className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-0" />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-[2rem] p-6 shadow-2xl relative z-10">
              <div className="flex items-center justify-center w-14 h-14 bg-red-500/10 text-red-400 rounded-full mx-auto mb-4 border border-red-500/20"><AlertCircle size={28} /></div>
              <h3 className="text-center text-white font-black text-lg">Delete User?</h3>
              <p className="text-center text-gray-400 text-xs mt-2">This user account will be permanently removed.</p>
              <div className="grid grid-cols-2 gap-3 mt-6">
                <button onClick={() => setDeletingUserId(null)} className="py-3 bg-slate-800 text-gray-300 font-bold rounded-xl text-sm border border-slate-700/50 hover:bg-slate-700/80 transition cursor-pointer">Cancel</button>
                <button onClick={() => handleDeleteUser(deletingUserId)} className="py-3 bg-red-600 hover:bg-red-500 text-white font-black rounded-xl text-sm transition cursor-pointer">Confirm Delete</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Bulk Delete Confirm */}
      <AnimatePresence>
        {showBulkConfirm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowBulkConfirm(false)} className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-0" />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-[2rem] p-6 shadow-2xl relative z-10">
              <div className="flex items-center justify-center w-14 h-14 bg-red-500/10 text-red-400 rounded-full mx-auto mb-4 border border-red-500/20"><AlertCircle size={28} /></div>
              <h3 className="text-center text-white font-black text-lg">Delete {selectedIds.size} Bookings?</h3>
              <p className="text-center text-gray-400 text-xs mt-2">These {selectedIds.size} booking records will be permanently deleted. This cannot be undone.</p>
              <div className="grid grid-cols-2 gap-3 mt-6">
                <button onClick={() => setShowBulkConfirm(false)} className="py-3 bg-slate-800 text-gray-300 font-bold rounded-xl text-sm border border-slate-700/50 hover:bg-slate-700/80 transition cursor-pointer">Cancel</button>
                <button onClick={handleBulkDelete} disabled={bulkDeleting} className="py-3 bg-red-600 hover:bg-red-500 text-white font-black rounded-xl text-sm transition cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2">
                  {bulkDeleting ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />}
                  {bulkDeleting ? 'Deleting...' : 'Delete All'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ══════════ EDIT BOOKING MODAL ══════════ */}
      <AnimatePresence>
        {isEditBookingModalOpen && editBookingData && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsEditBookingModalOpen(false)} className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-0" />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} 
              className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-2xl md:rounded-3xl shadow-2xl relative z-10 overflow-hidden flex flex-col">
              
              <form onSubmit={handleEditBookingSubmit} className="flex flex-col max-h-[85vh]">
                <div className="bg-slate-900 border-b border-slate-800 px-5 py-3.5 flex items-center justify-between flex-shrink-0">
                  <h3 className="font-black text-white text-base md:text-lg">Edit Booking</h3>
                  <button type="button" onClick={() => setIsEditBookingModalOpen(false)} className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition cursor-pointer"><X size={16} /></button>
                </div>
                
                <div className="p-5 md:p-6 space-y-4 overflow-y-auto no-scrollbar">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Full Name</label>
                      <input type="text" value={editBookingData.fullName || ''} onChange={e => setEditBookingData({...editBookingData, fullName: e.target.value})} required className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Email</label>
                      <input type="email" value={editBookingData.email || ''} onChange={e => setEditBookingData({...editBookingData, email: e.target.value})} required className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Phone</label>
                      <input type="text" value={editBookingData.phone || ''} onChange={e => setEditBookingData({...editBookingData, phone: e.target.value})} required className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Travel Date</label>
                      <input type="text" value={editBookingData.travelDate || ''} onChange={e => setEditBookingData({...editBookingData, travelDate: e.target.value})} required className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Trip Name</label>
                      <input type="text" value={editBookingData.tripName || ''} onChange={e => setEditBookingData({...editBookingData, tripName: e.target.value})} required className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Location</label>
                      <input type="text" value={editBookingData.tripLocation || ''} onChange={e => setEditBookingData({...editBookingData, tripLocation: e.target.value})} required className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Trip Price (₹)</label>
                      <input type="number" value={editBookingData.tripPrice || ''} onChange={e => setEditBookingData({...editBookingData, tripPrice: e.target.value})} required className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Message / Requirements</label>
                    <textarea rows="2" value={editBookingData.message || ''} onChange={e => setEditBookingData({...editBookingData, message: e.target.value})} className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm resize-none" />
                  </div>
                </div>

                <div className="bg-slate-900 border-t border-slate-800 p-5 flex justify-end gap-3 flex-shrink-0">
                  <button type="button" onClick={() => setIsEditBookingModalOpen(false)} className="px-5 py-2.5 rounded-xl font-bold text-sm text-slate-300 hover:bg-slate-800 transition cursor-pointer">Cancel</button>
                  <button type="submit" disabled={submittingBookingEdit} className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-6 py-2.5 rounded-xl font-black text-sm flex items-center gap-2 transition cursor-pointer disabled:opacity-50">
                    {submittingBookingEdit ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />} Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ══════════ EDIT CALLBACK MODAL ══════════ */}
      <AnimatePresence>
        {isEditCallbackModalOpen && editCallbackData && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsEditCallbackModalOpen(false)} className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-0" />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} 
              className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-2xl md:rounded-3xl shadow-2xl relative z-10 overflow-hidden flex flex-col">
              
              <form onSubmit={handleEditCallbackSubmit} className="flex flex-col max-h-[85vh]">
                <div className="bg-slate-900 border-b border-slate-800 px-5 py-3.5 flex items-center justify-between flex-shrink-0">
                  <h3 className="font-black text-white text-base md:text-lg">Edit Callback Request</h3>
                  <button type="button" onClick={() => setIsEditCallbackModalOpen(false)} className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition cursor-pointer"><X size={16} /></button>
                </div>
                
                <div className="p-5 md:p-6 space-y-4 overflow-y-auto no-scrollbar">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Full Name</label>
                      <input type="text" value={editCallbackData.name || ''} onChange={e => setEditCallbackData({...editCallbackData, name: e.target.value})} required className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Email</label>
                      <input type="email" value={editCallbackData.email || ''} onChange={e => setEditCallbackData({...editCallbackData, email: e.target.value})} required className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Phone</label>
                      <input type="text" value={editCallbackData.phone || ''} onChange={e => setEditCallbackData({...editCallbackData, phone: e.target.value})} required className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Message / Query</label>
                    <textarea rows="3" value={editCallbackData.message || ''} onChange={e => setEditCallbackData({...editCallbackData, message: e.target.value})} className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm resize-none" />
                  </div>
                </div>

                <div className="bg-slate-900 border-t border-slate-800 p-5 flex justify-end gap-3 flex-shrink-0">
                  <button type="button" onClick={() => setIsEditCallbackModalOpen(false)} className="px-5 py-2.5 rounded-xl font-bold text-sm text-slate-300 hover:bg-slate-800 transition cursor-pointer">Cancel</button>
                  <button type="submit" disabled={submittingCallbackEdit} className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-6 py-2.5 rounded-xl font-black text-sm flex items-center gap-2 transition cursor-pointer disabled:opacity-50">
                    {submittingCallbackEdit ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />} Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ══════════ EDIT USER DETAILS MODAL ══════════ */}
      <AnimatePresence>
        {isEditUserModalOpen && editUserData && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsEditUserModalOpen(false)} className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-0" />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} 
              className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-5 shadow-2xl relative z-10 max-h-[90vh] overflow-y-auto no-scrollbar">
              <form onSubmit={handleEditUserSubmit} className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-slate-800">
                  <h3 className="font-black text-white text-base">Edit User Details</h3>
                  <button type="button" onClick={() => setIsEditUserModalOpen(false)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"><X size={15} /></button>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Name</label>
                  <input type="text" value={editUserData.name || ''} onChange={e => setEditUserData({ ...editUserData, name: e.target.value })} required
                    className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Email</label>
                  <input type="email" value={editUserData.email || ''} onChange={e => setEditUserData({ ...editUserData, email: e.target.value })} required
                    className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                </div>
                <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
                  <button type="button" onClick={() => setIsEditUserModalOpen(false)} className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:bg-slate-800">Cancel</button>
                  <button type="submit" disabled={submittingUserEdit} className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5">
                    {submittingUserEdit ? <Loader2 size={13} className="animate-spin" /> : <Check size={13} />}
                    {submittingUserEdit ? 'Saving...' : 'Save User'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ══════════ ADD / EDIT BLOG MODAL ══════════ */}
      <AnimatePresence>
        {isAddBlogModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsAddBlogModalOpen(false)} className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-0" />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} 
              className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-2xl p-5 shadow-2xl relative z-10 max-h-[90vh] overflow-y-auto no-scrollbar">
              <form onSubmit={handleAddBlogSubmit} className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-slate-800">
                  <h3 className="font-black text-white text-base">{editingBlogId ? 'Edit Blog Article' : 'Write New Blog Article'}</h3>
                  <button type="button" onClick={() => setIsAddBlogModalOpen(false)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"><X size={15} /></button>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Title</label>
                  <input type="text" value={newBlog.title || ''} onChange={e => setNewBlog({ ...newBlog, title: e.target.value })} required
                    className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Category</label>
                    <input type="text" value={newBlog.category || ''} onChange={e => setNewBlog({ ...newBlog, category: e.target.value })} required
                      placeholder="e.g. Travel Tips"
                      className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {['Travel Tips', 'Destinations', 'Guides', 'Luxury', 'Budget', 'Food', 'Adventure'].map(cat => (
                        <button key={cat} type="button"
                          onClick={() => setNewBlog({ ...newBlog, category: cat })}
                          className={`px-2 py-0.5 rounded-full text-[9px] font-bold border transition cursor-pointer ${newBlog.category === cat ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300' : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-cyan-500/30 hover:text-cyan-400'}`}>
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Author</label>
                    <input type="text" value={newBlog.author || ''} onChange={e => setNewBlog({ ...newBlog, author: e.target.value })} required
                      className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Image URL</label>
                  <input type="url" value={newBlog.image || ''} onChange={e => setNewBlog({ ...newBlog, image: e.target.value })}
                    className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Content</label>
                  <textarea rows={5} value={newBlog.content || ''} onChange={e => setNewBlog({ ...newBlog, content: e.target.value })} required
                    className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm resize-none" />
                </div>
                <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
                  <button type="button" onClick={() => setIsAddBlogModalOpen(false)} className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:bg-slate-800">Cancel</button>
                  <button type="submit" className="bg-[#00bcd4] hover:bg-[#00acc1] text-white px-4 py-2 rounded-xl text-xs font-black">Publish</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Blog */}
      <AnimatePresence>
        {deletingBlogId && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDeletingBlogId(null)} className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-0" />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-[2rem] p-6 shadow-2xl relative z-10">
              <div className="flex items-center justify-center w-14 h-14 bg-red-500/10 text-red-400 rounded-full mx-auto mb-4 border border-red-500/20"><AlertCircle size={28} /></div>
              <h3 className="text-center text-white font-black text-lg">Delete Article?</h3>
              <p className="text-center text-gray-400 text-xs mt-2">This blog post will be permanently removed.</p>
              <div className="grid grid-cols-2 gap-3 mt-6">
                <button onClick={() => setDeletingBlogId(null)} className="py-3 bg-slate-800 text-gray-300 font-bold rounded-xl text-sm border border-slate-700/50 hover:bg-slate-700/80 transition cursor-pointer">Cancel</button>
                <button onClick={() => handleDeleteBlog(deletingBlogId)} className="py-3 bg-red-600 hover:bg-red-500 text-white font-black rounded-xl text-sm transition cursor-pointer">Confirm Delete</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ══════════ ADD / EDIT EVENT MODAL ══════════ */}
      <AnimatePresence>
        {isAddEventModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsAddEventModalOpen(false)} className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-0" />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} 
              className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-2xl p-5 shadow-2xl relative z-10 max-h-[90vh] overflow-y-auto no-scrollbar">
              <form onSubmit={handleAddEventSubmit} className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-slate-800">
                  <h3 className="font-black text-white text-base">{editingEventId ? 'Edit Event Details' : 'Create New Event'}</h3>
                  <button type="button" onClick={() => setIsAddEventModalOpen(false)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"><X size={15} /></button>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Event Title</label>
                  <input type="text" value={newEvent.title || ''} onChange={e => setNewEvent({ ...newEvent, title: e.target.value })} required
                    className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Date</label>
                    <input type="text" placeholder="e.g. 15 Oct 2026" value={newEvent.date || ''} onChange={e => setNewEvent({ ...newEvent, date: e.target.value })} required
                      className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Location</label>
                    <input type="text" placeholder="e.g. New Delhi" value={newEvent.location || ''} onChange={e => setNewEvent({ ...newEvent, location: e.target.value })} required
                      className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Category</label>
                    <input type="text" placeholder="e.g. Cultural, Music" value={newEvent.category || ''} onChange={e => setNewEvent({ ...newEvent, category: e.target.value })} required
                      className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Price (₹)</label>
                    <input type="number" value={newEvent.price || ''} onChange={e => setNewEvent({ ...newEvent, price: e.target.value })}
                      className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Image URL</label>
                  <input type="url" value={newEvent.image || ''} onChange={e => setNewEvent({ ...newEvent, image: e.target.value })}
                    className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Description</label>
                  <textarea rows={3} value={newEvent.description || ''} onChange={e => setNewEvent({ ...newEvent, description: e.target.value })} required
                    className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm resize-none" />
                </div>
                <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
                  <button type="button" onClick={() => setIsAddEventModalOpen(false)} className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:bg-slate-800">Cancel</button>
                  <button type="submit" className="bg-[#00bcd4] hover:bg-[#00acc1] text-white px-4 py-2 rounded-xl text-xs font-black">Save Event</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Event */}
      <AnimatePresence>
        {deletingEventId && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDeletingEventId(null)} className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-0" />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-[2rem] p-6 shadow-2xl relative z-10">
              <div className="flex items-center justify-center w-14 h-14 bg-red-500/10 text-red-400 rounded-full mx-auto mb-4 border border-red-500/20"><AlertCircle size={28} /></div>
              <h3 className="text-center text-white font-black text-lg">Delete Event?</h3>
              <p className="text-center text-gray-400 text-xs mt-2">This event will be permanently removed.</p>
              <div className="grid grid-cols-2 gap-3 mt-6">
                <button onClick={() => setDeletingEventId(null)} className="py-3 bg-slate-800 text-gray-300 font-bold rounded-xl text-sm border border-slate-700/50 hover:bg-slate-700/80 transition cursor-pointer">Cancel</button>
                <button onClick={() => handleDeleteEvent(deletingEventId)} className="py-3 bg-red-600 hover:bg-red-500 text-white font-black rounded-xl text-sm transition cursor-pointer">Confirm Delete</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ══════════ ADD / EDIT BANNER MODAL ══════════ */}
      <AnimatePresence>
        {isAddBannerModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsAddBannerModalOpen(false)} className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-0" />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} 
              className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-5 shadow-2xl relative z-10 max-h-[90vh] overflow-y-auto no-scrollbar">
              <form onSubmit={handleAddBannerSubmit} className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-slate-800">
                  <h3 className="font-black text-white text-base">{editingBannerId ? 'Edit Layout Banner' : 'Upload Layout Banner'}</h3>
                  <button type="button" onClick={() => setIsAddBannerModalOpen(false)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"><X size={15} /></button>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Banner Title</label>
                  <input type="text" value={newBanner.title || ''} onChange={e => setNewBanner({ ...newBanner, title: e.target.value })} required
                    className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Subtitle / Description</label>
                  <input type="text" value={newBanner.subtitle || ''} onChange={e => setNewBanner({ ...newBanner, subtitle: e.target.value })}
                    className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Image URL</label>
                  <input type="url" value={newBanner.imageUrl || ''} onChange={e => setNewBanner({ ...newBanner, imageUrl: e.target.value })} required
                    className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Action Link URL</label>
                  <input type="text" value={newBanner.link || ''} onChange={e => setNewBanner({ ...newBanner, link: e.target.value })}
                    className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-white text-xs md:text-sm" />
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" checked={newBanner.active} onChange={e => setNewBanner({ ...newBanner, active: e.target.checked })} id="banner-active" className="cursor-pointer" />
                  <label htmlFor="banner-active" className="text-xs text-slate-350 cursor-pointer">Active on Homepage</label>
                </div>
                <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
                  <button type="button" onClick={() => setIsAddBannerModalOpen(false)} className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:bg-slate-800">Cancel</button>
                  <button type="submit" className="bg-[#00bcd4] hover:bg-[#00acc1] text-white px-4 py-2 rounded-xl text-xs font-black">Save Banner</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Banner */}
      <AnimatePresence>
        {deletingBannerId && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDeletingBannerId(null)} className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-0" />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-[2rem] p-6 shadow-2xl relative z-10">
              <div className="flex items-center justify-center w-14 h-14 bg-red-500/10 text-red-400 rounded-full mx-auto mb-4 border border-red-500/20"><AlertCircle size={28} /></div>
              <h3 className="text-center text-white font-black text-lg">Delete Banner?</h3>
              <p className="text-center text-gray-400 text-xs mt-2">This homepage banner image will be permanently removed.</p>
              <div className="grid grid-cols-2 gap-3 mt-6">
                <button onClick={() => setDeletingBannerId(null)} className="py-3 bg-slate-800 text-gray-300 font-bold rounded-xl text-sm border border-slate-700/50 hover:bg-slate-700/80 transition cursor-pointer">Cancel</button>
                <button onClick={() => handleDeleteBanner(deletingBannerId)} className="py-3 bg-red-600 hover:bg-red-500 text-white font-black rounded-xl text-sm transition cursor-pointer">Confirm Delete</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Ticket */}
      <AnimatePresence>
        {deletingTicketId && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDeletingTicketId(null)} className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-0" />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-[2rem] p-6 shadow-2xl relative z-10">
              <div className="flex items-center justify-center w-14 h-14 bg-red-500/10 text-red-400 rounded-full mx-auto mb-4 border border-red-500/20"><AlertCircle size={28} /></div>
              <h3 className="text-center text-white font-black text-lg">Delete Ticket?</h3>
              <p className="text-center text-gray-400 text-xs mt-2">This ticket and its reply history will be permanently deleted.</p>
              <div className="grid grid-cols-2 gap-3 mt-6">
                <button onClick={() => setDeletingTicketId(null)} className="py-3 bg-slate-800 text-gray-300 font-bold rounded-xl text-sm border border-slate-700/50 hover:bg-slate-700/80 transition cursor-pointer">Cancel</button>
                <button onClick={() => handleDeleteTicket(deletingTicketId)} className="py-3 bg-red-600 hover:bg-red-500 text-white font-black rounded-xl text-sm transition cursor-pointer">Confirm Delete</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Admin;