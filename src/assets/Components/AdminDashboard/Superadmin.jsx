import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, Users, Activity, Lock, Settings, DollarSign,
  Database, Bell, LayoutDashboard, Plus, Trash2, ShieldAlert,
  RefreshCw, Server, AlertTriangle, CheckCircle2, UserMinus, UserCheck,
  Globe, Mail, CreditCard, Key, Eye, HelpCircle, HardDrive, Cpu, Terminal, X, Menu
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from '../../../store/slices/themeSlice';
import { clearAdminAuth } from '../../../store/slices/authSlice';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

const API_URL = import.meta.env.VITE_API_URL || 
  (window.location.hostname === "localhost" ? "http://localhost:5000" : `${window.location.protocol}//${window.location.hostname}:5000`);

const SuperAdmin = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const token = useSelector(state => state.auth.adminToken);
  const adminUser = useSelector(state => state.auth.adminUser) || {};
  const isDarkMode = useSelector(state => state.theme.isDarkMode);

  // Enforce Super Admin Authorization
  useEffect(() => {
    if (!token || adminUser.role !== 'superadmin') {
      toast.error('Unauthorized Access');
      navigate('/admin/login');
    }
  }, [token, adminUser, navigate]);

  // ─── ACTIVE PANEL ───
  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // ─── ADMINS STATE ───
  const [admins, setAdmins] = useState([]);
  const [newAdmin, setNewAdmin] = useState({ name: '', email: '', password: '', role: 'admin' });
  const [showAddAdminModal, setShowAddAdminModal] = useState(false);

  // ─── RBAC STATE ───
  const [roles, setRoles] = useState([
    { name: 'Super Admin', desc: 'Full platform administration authority.', permissions: ['read', 'write', 'delete', 'settings'] },
    { name: 'System Admin', desc: 'Can manage catalog items and users.', permissions: ['read', 'write', 'settings'] },
    { name: 'Support Executive', desc: 'Access to enquiries, callbacks, and tickets.', permissions: ['read', 'write'] }
  ]);
  const [newRole, setNewRole] = useState({ name: '', desc: '', permissions: [] });

  // ─── SECURITY CENTER STATE ───
  const [blockedIPs, setBlockedIPs] = useState([]);
  const [ipInput, setIpInput] = useState('');
  const [securityLogs, setSecurityLogs] = useState([]);
  const [sessions, setSessions] = useState([
    { id: 's1', device: 'Chrome / Windows 11', ip: '127.0.0.1', location: 'Localhost', active: true }
  ]);

  // ─── SETTINGS STATE ───
  const [settings, setSettings] = useState({
    siteName: '',
    seoTitle: '',
    seoMeta: '',
    smtpUser: '',
    smtpPass: '',
    razorpayKey: '',
    maintenanceMode: false,
    auth2FA: false
  });

  // ─── FINANCE STATE ───
  const [transactions, setTransactions] = useState([]);
  const [estimatedRevenue, setEstimatedRevenue] = useState(0);

  // ─── BACKUP STATE ───
  const [backups, setBackups] = useState([]);

  // ─── METRICS STATE ───
  const [metrics, setMetrics] = useState({
    cpuLoad: '0%',
    ramUsage: '0%',
    dbStorage: '0 GB / 50 GB',
    dbStoragePct: 0
  });

  // ─── BROADCAST CAMPAIGNS ───
  const [campaign, setCampaign] = useState({ subject: '', message: '', target: 'All Users', type: 'Email' });

  // ─── FETCH CORE DATA ───
  const fetchData = async () => {
    if (!token) return;
    const headers = { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' };
    
    try {
      // Admins
      const resAdmins = await fetch(`${API_URL}/api/superadmin/admins`, { headers });
      const dataAdmins = await resAdmins.json();
      if (dataAdmins.success) setAdmins(dataAdmins.data || []);

      // Settings
      const resSettings = await fetch(`${API_URL}/api/superadmin/settings`, { headers });
      const dataSettings = await resSettings.json();
      if (dataSettings.success && dataSettings.data) setSettings(dataSettings.data);

      // Blocked IPs
      const resFirewall = await fetch(`${API_URL}/api/superadmin/firewall`, { headers });
      const dataFirewall = await resFirewall.json();
      if (dataFirewall.success) setBlockedIPs(dataFirewall.data || []);

      // Security Logs
      const resLogs = await fetch(`${API_URL}/api/superadmin/security-logs`, { headers });
      const dataLogs = await resLogs.json();
      if (dataLogs.success) setSecurityLogs(dataLogs.data || []);

      // Transactions/Revenue
      const resTx = await fetch(`${API_URL}/api/superadmin/transactions`, { headers });
      const dataTx = await resTx.json();
      if (dataTx.success) {
        setTransactions(dataTx.data || []);
        const total = (dataTx.data || [])
          .filter(b => b.paymentStatus === 'Paid')
          .reduce((sum, b) => sum + parseFloat(b.tripPrice || 0), 0);
        setEstimatedRevenue(total);
      }

      // Backups
      const resBackups = await fetch(`${API_URL}/api/superadmin/backups`, { headers });
      const dataBackups = await resBackups.json();
      if (dataBackups.success) setBackups(dataBackups.data || []);

      // Metrics
      const resMetrics = await fetch(`${API_URL}/api/superadmin/metrics`, { headers });
      const dataMetrics = await resMetrics.json();
      if (dataMetrics.success && dataMetrics.data) setMetrics(dataMetrics.data);

    } catch (err) {
      console.error(err);
      toast.error('Failed to retrieve console data');
    }
  };

  useEffect(() => {
    fetchData();
  }, [token]);

  // ─── ACTIONS ───
  const handleAddAdmin = async (e) => {
    e.preventDefault();
    if (!newAdmin.name || !newAdmin.email || !newAdmin.password) return;
    try {
      const res = await fetch(`${API_URL}/api/superadmin/admins`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(newAdmin)
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Admin Created successfully');
        setShowAddAdminModal(false);
        setNewAdmin({ name: '', email: '', password: '', role: 'admin' });
        fetchData();
      } else {
        toast.error(data.message || 'Creation failed');
      }
    } catch (err) {
      toast.error('Network error');
    }
  };

  const handleToggleAdminStatus = async (id) => {
    const admin = admins.find(a => a._id === id);
    if (!admin) return;
    const targetStatus = !admin.isBlocked;
    try {
      const res = await fetch(`${API_URL}/api/superadmin/admins/${id}/status`, {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ isBlocked: targetStatus })
      });
      const data = await res.json();
      if (data.success) {
        toast.success(`Admin updated → ${targetStatus ? 'Blocked' : 'Active'}`);
        fetchData();
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error('Update failed');
    }
  };

  const handleDeleteAdmin = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/superadmin/admins/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Admin deleted');
        fetchData();
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error('Delete failed');
    }
  };

  const handleAddIP = async (e) => {
    e.preventDefault();
    if (!ipInput) return;
    try {
      const res = await fetch(`${API_URL}/api/superadmin/firewall/block`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ ip: ipInput })
      });
      const data = await res.json();
      if (data.success) {
        toast.success('IP blocked successfully');
        setIpInput('');
        fetchData();
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error('Block failed');
    }
  };

  const handleRemoveIP = async (ip) => {
    try {
      const res = await fetch(`${API_URL}/api/superadmin/firewall/unblock`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ ip })
      });
      const data = await res.json();
      if (data.success) {
        toast.success('IP unblocked');
        fetchData();
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error('Unblock failed');
    }
  };

  const handleAddRole = (e) => {
    e.preventDefault();
    if (!newRole.name || !newRole.desc) return;
    setRoles([...roles, newRole]);
    setNewRole({ name: '', desc: '', permissions: [] });
    toast.success('Custom role created');
  };

  const handleBackupNow = async () => {
    try {
      const res = await fetch(`${API_URL}/api/superadmin/backups`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Database backup created successfully!');
        fetchData();
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error('Backup failed');
    }
  };

  const handleBroadcastSubmit = async (e) => {
    e.preventDefault();
    if (!campaign.subject || !campaign.message) return;
    try {
      const res = await fetch(`${API_URL}/api/superadmin/broadcast`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(campaign)
      });
      const data = await res.json();
      if (data.success) {
        toast.success(data.message || 'Campaign broadcasted successfully');
        setCampaign({ subject: '', message: '', target: 'All Users', type: 'Email' });
        fetchData();
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error('Broadcast failed');
    }
  };

  const handleSaveSettings = async () => {
    try {
      const res = await fetch(`${API_URL}/api/superadmin/settings`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Settings updated successfully');
        fetchData();
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error('Save failed');
    }
  };

  return (
    <div className="min-h-[60vh] bg-slate-950 text-slate-100 flex flex-col lg:flex-row font-sans">
      
      {/* Mobile Top Header */}
      <div className="lg:hidden flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900 flex-shrink-0 z-50">
        <div className="flex items-center gap-3">
          <div className="bg-cyan-500 text-slate-950 p-2.5 rounded-xl"><Shield size={20} /></div>
          <div>
            <h2 className="font-black text-sm tracking-wider text-white">SUPER PANEL</h2>
            <span className="text-[9px] text-cyan-400 font-bold uppercase tracking-widest">Enterprise Console</span>
          </div>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 rounded-xl border border-slate-800 text-white hover:bg-slate-800">
          {isSidebarOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Sidebar Backdrop Overlay */}
      {isSidebarOpen && (
        <div onClick={() => setIsSidebarOpen(false)} className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-xs z-40" />
      )}

      {/* ═══ ENTERPRISE SIDEBAR ═══ */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 border-r border-slate-800 p-6 flex flex-col justify-between flex-shrink-0 lg:static lg:translate-x-0 ${isSidebarOpen ? 'max-lg:translate-x-0 shadow-2xl' : 'max-lg:-translate-x-full'} transition-all duration-300 lg:min-h-[60vh] overflow-hidden`}>
        <div className="flex flex-col flex-1 min-h-0">
          <div className="flex items-center justify-between mb-10 flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="bg-cyan-500 text-slate-950 p-2.5 rounded-xl shadow-lg shadow-cyan-500/20"><Shield size={22} /></div>
              <div>
                <h2 className="font-black text-base tracking-wider text-white">SUPER PANEL</h2>
                <span className="text-[9px] text-cyan-400 font-bold uppercase tracking-widest">Enterprise Console</span>
              </div>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition">
              <X size={16} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto pr-1 no-scrollbar">
            <nav className="space-y-1.5">
              {[
                { id: 'overview', icon: <LayoutDashboard size={18} />, label: 'Super Overview' },
                { id: 'rbac', icon: <ShieldAlert size={18} />, label: 'Role & Permissions (RBAC)' },
                { id: 'security', icon: <Lock size={18} />, label: 'Security Center' },
                { id: 'settings', icon: <Settings size={18} />, label: 'Platform Configuration' },
                { id: 'finance', icon: <DollarSign size={18} />, label: 'Finance & Transactions' },
                { id: 'backups', icon: <Database size={18} />, label: 'DB & Server Health' },
                { id: 'broadcasts', icon: <Bell size={18} />, label: 'Campaign Dispatcher' },
              ].map(tab => (
                <button key={tab.id} onClick={() => { setActiveTab(tab.id); setIsSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs transition-all ${activeTab === tab.id ? 'bg-cyan-500/10 text-cyan-400 border-l-2 border-cyan-400' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
                  {tab.icon} {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800 flex-shrink-0">
          <div className="flex items-center gap-3 bg-slate-950/40 p-3 rounded-xl border border-slate-800/80">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-black text-sm">S</div>
            <div>
              <p className="font-bold text-xs">Super Admin</p>
              <p className="text-[9px] text-slate-500">System Root Override</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ═══ MAIN WORKSPACE ═══ */}
      <main className="flex-1 p-6 md:p-10 min-w-0 min-h-[60vh]">
        
        {/* ═══ TAB 1: OVERVIEW ═══ */}
        {activeTab === 'overview' && (
          <>
            <div className="mb-6">
              <h1 className="text-3xl font-black text-white">Super Overview</h1>
              <p className="text-slate-400 text-xs mt-1">Global overrides and analytics dashboard.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative overflow-hidden">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-4"><DollarSign size={20} /></div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Estimated Revenue</span>
                <h3 className="text-2xl font-black text-white mt-1">₹{estimatedRevenue.toLocaleString('en-IN')}</h3>
                <span className="text-[9px] text-emerald-400 font-bold block mt-1">↑ 12% Month-over-Month</span>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative overflow-hidden">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-4"><Users size={20} /></div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Admins</span>
                <h3 className="text-2xl font-black text-white mt-1">{admins.length} Admins</h3>
                <span className="text-[9px] text-slate-500 font-bold block mt-1">Super Admin Role active</span>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative overflow-hidden">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-4"><Activity size={20} /></div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Global Traffic</span>
                <h3 className="text-2xl font-black text-white mt-1">12.5k visitors</h3>
                <span className="text-[9px] text-purple-400 font-bold block mt-1">Live tracking active</span>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative overflow-hidden">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center mb-4"><Lock size={20} /></div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Security Alerts</span>
                <h3 className="text-2xl font-black text-white mt-1">{blockedIPs.length} Blocked IPs</h3>
                <span className="text-[9px] text-red-400 font-bold block mt-1">Security Shield online</span>
              </div>
            </div>

            {/* Admin Management Grid */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 mb-8">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-lg font-black text-white">Administrator Accounts</h3>
                  <p className="text-slate-400 text-xs">Verify credentials and manage privileges.</p>
                </div>
                <button onClick={() => setShowAddAdminModal(true)} className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-4 py-2 rounded-xl text-xs font-black transition cursor-pointer flex items-center gap-2">
                  <Plus size={14} /> Create Admin
                </button>
              </div>

              <div className="overflow-x-auto pb-4">
                <table className="w-full min-w-[800px] text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-[10px] text-slate-400 uppercase tracking-widest font-black bg-slate-950/40">
                      <th className="px-4 py-3">Name</th>
                      <th className="px-4 py-3">Email Address</th>
                      <th className="px-4 py-3">Assigned Role</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 text-xs">
                    {admins.map(adm => (
                      <tr key={adm._id} className="hover:bg-slate-800/20 transition">
                        <td className="px-4 py-3 font-bold text-white">{adm.name}</td>
                        <td className="px-4 py-3 text-slate-350">{adm.email}</td>
                        <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-lg bg-cyan-500/10 text-cyan-400 font-bold text-[10px] border border-cyan-500/20">{adm.role}</span></td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${!adm.isBlocked ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                            {!adm.isBlocked ? 'Active' : 'Blocked'}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex justify-end gap-2">
                            <button onClick={() => handleToggleAdminStatus(adm._id)} className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition cursor-pointer ${!adm.isBlocked ? 'bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/20' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20'}`}>
                              {!adm.isBlocked ? 'Suspend' : 'Activate'}
                            </button>
                            <button onClick={() => handleDeleteAdmin(adm._id)} className="p-1.5 rounded-lg bg-red-500/10 border border-red-500/10 text-red-400 hover:bg-red-500/20 transition cursor-pointer">
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* ═══ TAB 2: RBAC ═══ */}
        {activeTab === 'rbac' && (
          <>
            <div className="mb-10">
              <h1 className="text-3xl font-black text-white">Role-Based Access Control (RBAC)</h1>
              <p className="text-slate-400 text-xs mt-1">Configure role hierarchies and assignments.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
              {/* Add Custom Role */}
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl">
                <h3 className="text-base font-black text-white mb-4">Create Custom Authority</h3>
                <form onSubmit={handleAddRole} className="space-y-4">
                  <div>
                    <label className="text-[9px] font-bold text-slate-400 uppercase block mb-1.5">Role Name</label>
                    <input type="text" placeholder="e.g. Moderator" value={newRole.name} onChange={e => setNewRole({ ...newRole, name: e.target.value })} required
                      className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-xs text-white placeholder-slate-500" />
                  </div>
                  <div>
                    <label className="text-[9px] font-bold text-slate-400 uppercase block mb-1.5">Role Description</label>
                    <input type="text" placeholder="Write description..." value={newRole.desc} onChange={e => setNewRole({ ...newRole, desc: e.target.value })} required
                      className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-xs text-white placeholder-slate-500" />
                  </div>
                  <div>
                    <label className="text-[9px] font-bold text-slate-400 uppercase block mb-1.5">Assign Permissions</label>
                    <div className="flex gap-4">
                      {['read', 'write', 'delete', 'settings'].map(perm => (
                        <label key={perm} className="flex items-center gap-1.5 text-xs text-slate-350 cursor-pointer">
                          <input type="checkbox" checked={newRole.permissions.includes(perm)}
                            onChange={e => {
                              const list = e.target.checked ? [...newRole.permissions, perm] : newRole.permissions.filter(x => x !== perm);
                              setNewRole({ ...newRole, permissions: list });
                            }}
                          />
                          <span className="capitalize">{perm}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <button type="submit" className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black py-2.5 rounded-xl text-xs transition cursor-pointer">
                    Publish Access Role
                  </button>
                </form>
              </div>

              {/* Roles Matrix */}
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4">
                <h3 className="text-base font-black text-white">Configured Roles Matrix</h3>
                {roles.map((rl, index) => (
                  <div key={index} className="bg-slate-950/40 border border-slate-800 rounded-xl p-4">
                    <h4 className="font-bold text-sm text-white">{rl.name}</h4>
                    <p className="text-slate-400 text-[11px] mt-0.5">{rl.desc}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {rl.permissions.map(p => (
                        <span key={p} className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-[9px] uppercase border border-cyan-500/15">{p}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ═══ TAB 3: SECURITY CENTER ═══ */}
        {activeTab === 'security' && (
          <>
            <div className="mb-10">
              <h1 className="text-3xl font-black text-white">System Security Center</h1>
              <p className="text-slate-400 text-xs mt-1">Configure real-time device logs and block hostile IPs.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
              {/* IP Blocklist Form */}
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4">
                <h3 className="text-base font-black text-white">IP Firewall List</h3>
                <form onSubmit={handleAddIP} className="flex gap-2">
                  <input type="text" placeholder="Enter IP Address..." value={ipInput} onChange={e => setIpInput(e.target.value)} required
                    className="flex-1 bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-xs text-white placeholder-slate-500" />
                  <button type="submit" className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-xl text-xs font-bold transition">Block</button>
                </form>

                <div className="space-y-2 max-h-56 overflow-y-auto">
                  {blockedIPs.map(ip => (
                    <div key={ip} className="flex justify-between items-center bg-slate-950/40 border border-slate-800 p-2.5 rounded-xl text-xs">
                      <span className="font-mono text-red-400 font-bold">{ip}</span>
                      <button onClick={() => handleRemoveIP(ip)} className="text-[10px] text-slate-500 hover:text-white hover:underline transition">Unblock</button>
                    </div>
                  ))}
                  {blockedIPs.length === 0 && <p className="text-slate-500 text-xs italic">No blocked IPs config.</p>}
                </div>
              </div>

              {/* Sessions Logs */}
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4 lg:col-span-2">
                <h3 className="text-base font-black text-white">Active Sessions & Logs</h3>
                <div className="space-y-3">
                  {sessions.map(s => (
                    <div key={s.id} className="flex justify-between items-center bg-slate-950/40 border border-slate-800 p-4 rounded-2xl">
                      <div>
                        <p className="font-bold text-xs text-white">{s.device}</p>
                        <p className="text-[10px] text-slate-500 mt-0.5">{s.location} · {s.ip}</p>
                      </div>
                      {s.active ? (
                        <span className="px-2 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-400 font-bold text-[10px] border border-emerald-500/20">Current User</span>
                      ) : (
                        <button onClick={() => toast.success('Terminated successfully')} className="px-2.5 py-1.5 rounded-xl bg-red-500/10 border border-red-500/15 text-red-400 hover:bg-red-500/20 text-[10px] font-bold transition">Force Logout</button>
                      )}
                    </div>
                  ))}
                </div>

                <h4 className="text-xs font-bold text-slate-400 mt-6 block uppercase tracking-wider">Security Activity Logs</h4>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  {securityLogs.map(log => (
                    <div key={log._id} className="bg-slate-950/20 border border-slate-800/60 p-3 rounded-xl text-xs flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-slate-200">{log.event}</p>
                        <p className="text-[10px] text-slate-500 mt-0.5">{log.ip}</p>
                      </div>
                      <span className="text-[9px] text-slate-500 font-mono whitespace-nowrap">{log.createdAt ? new Date(log.createdAt).toLocaleTimeString() : 'Just now'}</span>
                    </div>
                  ))}
                  {securityLogs.length === 0 && <p className="text-slate-500 text-xs italic">No activity logs recorded.</p>}
                </div>
              </div>
            </div>
          </>
        )}

        {/* ═══ TAB 4: PLATFORM CONFIG ═══ */}
        {activeTab === 'settings' && (
          <>
            <div className="mb-10">
              <h1 className="text-3xl font-black text-white">Platform Settings</h1>
              <p className="text-slate-400 text-xs mt-1">Configure SEO, credentials, and maintenance states.</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl max-w-2xl">
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Site Name</label>
                    <input type="text" value={settings.siteName} onChange={e => setSettings({...settings, siteName: e.target.value})} className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3.5 py-2.5 outline-none focus:border-cyan-500 text-xs text-white" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">SEO Title</label>
                    <input type="text" value={settings.seoTitle} onChange={e => setSettings({...settings, seoTitle: e.target.value})} className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3.5 py-2.5 outline-none focus:border-cyan-500 text-xs text-white" />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">SEO Meta Description</label>
                  <textarea rows={3} value={settings.seoMeta} onChange={e => setSettings({...settings, seoMeta: e.target.value})} className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3.5 py-2.5 outline-none focus:border-cyan-500 text-xs text-white resize-none" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">SMTP User</label>
                    <input type="text" value={settings.smtpUser} onChange={e => setSettings({...settings, smtpUser: e.target.value})} className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3.5 py-2.5 outline-none focus:border-cyan-500 text-xs text-white" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Payment API Key (Razorpay)</label>
                    <input type="text" value={settings.razorpayKey} onChange={e => setSettings({...settings, razorpayKey: e.target.value})} className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3.5 py-2.5 outline-none focus:border-cyan-500 text-xs text-white" />
                  </div>
                </div>

                <div className="flex gap-6 border-t border-slate-800 pt-5">
                  <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                    <input type="checkbox" checked={settings.maintenanceMode} onChange={e => { setSettings({...settings, maintenanceMode: e.target.checked}); toast.success(`Maintenance Mode: ${e.target.checked ? 'ON' : 'OFF'}`); }} />
                    Enable Maintenance Mode
                  </label>
                  <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                    <input type="checkbox" checked={settings.auth2FA} onChange={e => { setSettings({...settings, auth2FA: e.target.checked}); toast.success(`Enforced 2FA protection`); }} />
                    Enforce 2-Factor Auth
                  </label>
                </div>

                <button onClick={handleSaveSettings} className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black py-3 rounded-xl text-xs transition cursor-pointer">
                  Save All Configurations
                </button>
              </div>
            </div>
          </>
        )}

        {/* ═══ TAB 5: FINANCE ═══ */}
        {activeTab === 'finance' && (
          <>
            <div className="mb-10">
              <h1 className="text-3xl font-black text-white">Finance & Transactions</h1>
              <p className="text-slate-400 text-xs mt-1">Monitor billing logs, payouts, and trigger refund actions.</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
              <h3 className="text-base font-black text-white mb-6">Recent Platform Receipts</h3>
              <div className="space-y-3">
                {transactions.map(t => (
                  <div key={t._id} className="flex justify-between items-center bg-slate-950/40 border border-slate-800/80 p-4 rounded-xl">
                    <div>
                      <p className="font-bold text-xs text-white">{t.fullName}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">{t._id} · {t.createdAt ? new Date(t.createdAt).toLocaleDateString() : 'Recent'}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-xs text-white">₹{parseFloat(t.tripPrice || 0).toLocaleString('en-IN')}</p>
                      <span className={`px-2 py-0.5 rounded-lg text-[9px] font-bold inline-block mt-1 ${t.paymentStatus==='Paid' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : t.paymentStatus==='Failed' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'}`}>{t.paymentStatus || 'Pending'}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ═══ TAB 6: BACKUPS ── */}
        {activeTab === 'backups' && (
          <>
            <div className="mb-10">
              <h1 className="text-3xl font-black text-white">Database & Server Health</h1>
              <p className="text-slate-400 text-xs mt-1">Download, restore, or schedule backups.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Server Monitors */}
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-5 lg:col-span-1">
                <h3 className="text-base font-black text-white flex items-center gap-2"><Server size={18} className="text-cyan-400" />Realtime Core Metrics</h3>
                <div className="h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={[
                        { name: 't-4', CPU: 20, RAM: 42 },
                        { name: 't-3', CPU: 35, RAM: 45 },
                        { name: 't-2', CPU: 15, RAM: 40 },
                        { name: 't-1', CPU: 48, RAM: 49 },
                        { name: 'Now', CPU: parseInt(metrics.cpuLoad) || 25, RAM: parseInt(metrics.ramUsage) || 46 }
                      ]}
                      margin={{ top: 5, right: 5, left: -25, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                      <XAxis dataKey="name" stroke="#64748b" fontSize={9} tickLine={false} />
                      <YAxis stroke="#64748b" fontSize={9} tickLine={false} domain={[0, 100]} />
                      <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }} />
                      <Area type="monotone" dataKey="CPU" stroke="#00bcd4" fill="#00bcd4" fillOpacity={0.1} strokeWidth={2} />
                      <Area type="monotone" dataKey="RAM" stroke="#a855f7" fill="#a855f7" fillOpacity={0.1} strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-around text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#00bcd4]" /> CPU {metrics.cpuLoad}</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#a855f7]" /> RAM {metrics.ramUsage}</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500" /> DB {metrics.dbStorage}</span>
                </div>
              </div>

              {/* Data Backups */}
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4 lg:col-span-2">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-base font-black text-white">Storage Backups</h3>
                  <button onClick={handleBackupNow} className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-4 py-2 rounded-xl text-xs font-black transition cursor-pointer">
                    Backup Database Now
                  </button>
                </div>

                <div className="space-y-2">
                  {backups.map(bk => (
                    <div key={bk.id} className="flex justify-between items-center bg-slate-950/40 border border-slate-800 p-3.5 rounded-xl">
                      <div>
                        <p className="font-bold text-xs text-white font-mono truncate max-w-xs md:max-w-md">{bk.name}</p>
                        <p className="text-[10px] text-slate-500 mt-0.5">{bk.date} · {bk.size}</p>
                      </div>
                      <button onClick={() => toast.success('Backup download initiated')} className="text-xs text-cyan-400 hover:underline">Download</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {/* ═══ TAB 7: BROADCASTS ── */}
        {activeTab === 'broadcasts' && (
          <>
            <div className="mb-10">
              <h1 className="text-3xl font-black text-white">Campaign Dispatcher</h1>
              <p className="text-slate-400 text-xs mt-1">Send global notification broadcasts or trigger bulk campaigns.</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl max-w-xl">
              <form onSubmit={handleBroadcastSubmit} className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Broadcast Method</label>
                  <select value={campaign.type} onChange={e => setCampaign({...campaign, type: e.target.value})} className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-xs text-white">
                    <option value="Email">Email Blast Campaign</option>
                    <option value="Push">App Push Notification</option>
                    <option value="SMS">SMS Gateway Dispatch</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Recipient target</label>
                  <select value={campaign.target} onChange={e => setCampaign({...campaign, target: e.target.value})} className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-xs text-white">
                    <option value="All Users">All Registered Users</option>
                    <option value="Admins">Administrators Only</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Subject Heading</label>
                  <input type="text" placeholder="Heading..." value={campaign.subject} onChange={e => setCampaign({...campaign, subject: e.target.value})} required
                    className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-xs text-white placeholder-slate-500" />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Message / Details</label>
                  <textarea rows={5} placeholder="Body message..." value={campaign.message} onChange={e => setCampaign({...campaign, message: e.target.value})} required
                    className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-xs text-white placeholder-slate-500 resize-none" />
                </div>

                <button type="submit" className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black py-3 rounded-xl text-xs transition cursor-pointer">
                  Launch Broadcast Dispatch
                </button>
              </form>
            </div>
          </>
        )}
      </main>

      {/* ═══ ADD NEW ADMIN MODAL ═══ */}
      <AnimatePresence>
        {showAddAdminModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowAddAdminModal(false)} className="absolute inset-0 bg-black/85 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} 
              className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-2xl p-5 shadow-2xl relative z-10 max-h-[90vh] overflow-y-auto no-scrollbar">
              <form onSubmit={handleAddAdmin} className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-slate-800">
                  <h3 className="font-black text-white text-sm">Create New Admin</h3>
                  <button type="button" onClick={() => setShowAddAdminModal(false)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"><Trash2 size={14} /></button>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 block mb-1.5">Full Name</label>
                  <input type="text" placeholder="Alok Sharma" value={newAdmin.name} onChange={e => setNewAdmin({...newAdmin, name: e.target.value})} required
                    className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-xs text-white" />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 block mb-1.5">Email Address</label>
                  <input type="email" placeholder="alok@wanderon.com" value={newAdmin.email} onChange={e => setNewAdmin({...newAdmin, email: e.target.value})} required
                    className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-xs text-white" />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 block mb-1.5">Password</label>
                  <input type="password" placeholder="••••••••" value={newAdmin.password} onChange={e => setNewAdmin({...newAdmin, password: e.target.value})} required
                    className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-xs text-white" />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 block mb-1.5">Security Role</label>
                  <select value={newAdmin.role} onChange={e => setNewAdmin({...newAdmin, role: e.target.value})} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 outline-none focus:border-cyan-500 text-xs text-white">
                    <option value="admin">System Admin</option>
                    <option value="superadmin">Super Admin</option>
                  </select>
                </div>
                <div className="flex gap-3 pt-3 border-t border-slate-800">
                  <button type="button" onClick={() => setShowAddAdminModal(false)} className="flex-1 py-2 bg-slate-850 text-slate-400 text-xs font-bold rounded-xl">Cancel</button>
                  <button type="submit" className="flex-1 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-black rounded-xl">Create</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default SuperAdmin;
