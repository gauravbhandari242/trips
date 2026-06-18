import React, { useState, useEffect, useRef } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { User, ShieldCheck, LogOut } from "lucide-react";
import UserAuthModal from './UserAuthModal';

import { 
  ChevronDown, Search, X, Menu, Phone, Calendar, 
  CreditCard, Users, Info, FileText, MapPin, Mountain
} from "lucide-react";

export default function Navbar() {
  const navigate = useNavigate();
  const suggestionRef = useRef(null); 
  const { pathname } = useLocation();
  const isAdminRoute = pathname.startsWith('/admin') || pathname.startsWith('/superadmin');
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeHover, setActiveHover] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null); 
  
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  useEffect(() => {
    const checkUser = () => {
      const saved = localStorage.getItem('adminUser');
      if (saved) {
        try {
          setAdminUser(JSON.parse(saved));
        } catch (e) {
          setAdminUser(null);
        }
      } else {
        setAdminUser(null);
      }
    };
    checkUser();

    const interval = setInterval(checkUser, 1000);
    return () => clearInterval(interval);
  }, []);

  // Check for logged-in regular user
  useEffect(() => {
    const checkCurrentUser = () => {
      const saved = localStorage.getItem('currentUser');
      const token = localStorage.getItem('userToken');
      if (saved && token) {
        try { setCurrentUser(JSON.parse(saved)); } catch { setCurrentUser(null); }
      } else {
        setCurrentUser(null);
      }
    };
    checkCurrentUser();
    const interval = setInterval(checkCurrentUser, 1000);
    return () => clearInterval(interval);
  }, []);

  // Dynamic Backend URL check for production deployment
  const BACKEND_URL = window.location.hostname === "localhost" 
    ? "http://localhost:5000" 
    : "https://trips-3-menp.onrender.com";

  const pathMap = {
    "Europe": "/destinations/europe",
    "Thailand": "/destinations/thailand",
    "Bali": "/destinations/bali",
    "Vietnam": "/destinations/vietnam",
    "Dubai": "/destinations/dubai",
    "Singapore": "/destinations/singapore",
    "Manali": "/destinations/manali",
    "Ladakh": "/destinations/ladakh",
    "Sikkim": "/destinations/sikkim",
    "Goa": "/destinations/goa",
    "Rajasthan": "/destinations/rajasthan",
    "Kerala": "/destinations/kerala",
    "Spiti Expedition": "/destinations/spiti-expedition",
    "Meghalaya Adventure": "/destinations/meghalaya-adventure",
    "Kashmir Summer": "/destinations/kashmir-summer"
  };

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (searchQuery.trim().length > 0) {
        setIsLoading(true);
        const query = searchQuery.toLowerCase().trim();

        const staticMatches = Object.keys(pathMap)
          .filter(pageName => pageName.toLowerCase().includes(query))
          .map(pageName => ({
            _id: `static-${pageName}`,
            title: pageName,
            location: "Explore Destination",
            isStatic: true,
            path: pathMap[pageName]
          }));

        try {
          const res = await fetch(`${BACKEND_URL}/api/trips?search=${encodeURIComponent(searchQuery)}`);
          if (!res.ok) throw new Error("Network status error");
          
          const result = await res.json();
          let dynamicMatches = [];
          if (result.success && result.data) {
            dynamicMatches = result.data;
          }

          // Static destinations ALWAYS show if query matches.
          // Dynamic DB trips are deduplicated: hide only if exact title match with a static.
          const staticTitles = new Set(staticMatches.map(s => s.title.toLowerCase()));
          const uniqueDynamic = dynamicMatches.filter(dynItem =>
            !staticTitles.has((dynItem.title || "").toLowerCase())
          );

          setSuggestions([...staticMatches, ...uniqueDynamic].slice(0, 8));
          setShowSuggestions(true);
        } catch (err) {
          console.error("Search API sync failed, using static fallback", err);
          
          // Fallback static filtering (if API fails but we have static list)
          setSuggestions(staticMatches); 
        } finally {
          setIsLoading(false);
        }
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    };

    const timer = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(timer);
  }, [searchQuery, BACKEND_URL]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (suggestionRef.current && !suggestionRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e, selectedItem = null) => {
    const isEnter = e?.key === "Enter";
    const isClick = e?.type === "click" || e?.type === "mousedown";

    if (isClick && e?.type === "mousedown") {
      e.preventDefault();
    }

    if (selectedItem || isEnter || isClick) {
      if (selectedItem && selectedItem.isStatic) {
        navigate(selectedItem.path);
      } else {
        const finalVal = typeof selectedItem === 'string' ? selectedItem : (selectedItem?.title || searchQuery);
        if (finalVal.trim()) {
          navigate(`/tripsPage?search=${encodeURIComponent(finalVal.trim())}`);
        }
      }
      setIsSearchOpen(false);
      setShowSuggestions(false);
      setSearchQuery("");
      setIsMenuOpen(false);
    }
  };

  const desktopTopLinks = [
    { name: "Luxury Experiences", path: "/luxury" },
    { name: "Upcoming Trips", path: "/upcoming-expeditions", icon: <Calendar className="w-4 h-4 text-cyan-500 transition-transform group-hover:scale-110" /> },
    { name: "Corporate Tours", path: "/corporateTours" },
    { name: "Blogs", path: "/blogsPage" },
    { name: "About Us", path: "/aboutUs" },
    { name: "Payments", path: "/payments" },
  ];

  const mobileLinks = [
    { name: "International Trips", hasRows: true, path: "#" },
    { name: "India Trips", hasRows: true, path: "#" },
    { name: "Group Tours", hasRows: true, path: "#" },
    { name: "Gift Cards", icon: "🎁", path: "/giftCards" },
    { name: "Events & Festivals", badge: "NEW", path: "/eventsFestivalsPage" },
    { name: "Weekend Getaways", path: "/weekendGetawaysPage" },
    { name: "Luxury Experiences", path: "/luxury", icon: <Info className="w-4 h-4 text-cyan-500" /> },
    { name: "Upcoming Trips", path: "/upcoming-expeditions", icon: <Calendar className="w-4 h-4 text-cyan-500" /> },
    { name: "Corporate Tours", path: "/corporateTours", icon: <Users className="w-4 h-4 text-cyan-500" /> },
    { name: "Blogs", path: "/blogsPage", icon: <FileText className="w-4 h-4 text-cyan-500" /> },
    { name: "Payments", path: "/payments", icon: <CreditCard className="w-4 h-4 text-cyan-500" /> },
    { name: "About Us", path: "/aboutUs", icon: <Info className="w-4 h-4 text-cyan-500" /> },
  ];

  // ── Dropdown data (static) ──
  const dropdownData = {
    "International Trips": ["Europe", "Thailand", "Bali", "Vietnam", "Dubai", "Singapore"],
    "India Trips": ["Manali", "Ladakh", "Sikkim", "Goa", "Rajasthan", "Kerala"],
    "Group Tours": ["Spiti Expedition", "Meghalaya Adventure", "Kashmir Summer"],
  };


  return (
    <nav className="relative z-[9999] font-sans w-full bg-white select-none antialiased shadow-sm">
      {/* --- TOP BAR --- */}
      <div className="bg-[#00A9C6] lg:bg-white text-white lg:text-gray-700 px-4 sm:px-6 md:px-8 lg:px-12 py-3 flex items-center justify-between relative z-[1000] h-14 lg:h-20 transition-colors duration-300">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 flex-shrink-0 group">
          <div className="bg-white text-[#00A9C6] lg:bg-[#00A9C6] lg:text-white p-1.5 rounded-lg shadow-sm group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">
            <Mountain className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <span className="font-black text-[16px] sm:text-[20px] tracking-wider uppercase text-white lg:text-gray-800 transition-colors">
            Wander<span className="text-yellow-300 lg:text-[#00A9C6] transition-colors">On</span>
          </span>
        </Link>

        {/* Search Input Container - Desktop Only Area */}
        <div className="flex-1 hidden lg:flex justify-start px-2 relative" ref={suggestionRef}>
          <div className="flex items-center relative w-full max-w-[320px] xl:max-w-[400px] mx-6">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearch}
              onFocus={() => searchQuery.length > 0 && setShowSuggestions(true)}
              placeholder="Where do you want to go?"
              className="w-full border border-gray-200 rounded-full py-2 px-5 pr-10 text-[13px] outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 transition-all text-gray-700 placeholder:text-gray-400"
            />
            <Search className="absolute right-4 w-4 h-4 text-cyan-500 cursor-pointer hover:scale-110 transition-transform" onClick={(e) => handleSearch(e)} />
            
            {showSuggestions && (
              <div className="absolute top-[115%] left-0 w-full bg-white shadow-2xl rounded-2xl border border-gray-100 overflow-hidden py-2 z-50 transform origin-top transition-all duration-200 animate-in fade-in slide-in-from-top-2">
                {isLoading ? (
                  <div className="px-5 py-4 text-gray-400 text-xs italic text-center flex items-center justify-center gap-2">
                    <div className="w-3 h-3 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
                    Searching destinations...
                  </div>
                ) : suggestions.length > 0 ? (
                  suggestions.map((item) => (
                    <div 
                      key={item._id} 
                      onMouseDown={(e) => handleSearch(e, item)} 
                      className="px-5 py-3 hover:bg-cyan-50/70 cursor-pointer flex items-center gap-3 group transition-colors"
                    >
                      <MapPin className={`w-4 h-4 flex-shrink-0 ${item.isStatic ? 'text-amber-500' : 'text-slate-300'} group-hover:text-cyan-500 transition-colors`} />
                      <div className="flex flex-col">
                        <span className="text-[13px] font-bold text-gray-700 group-hover:text-cyan-600 transition-colors">{item.title}</span>
                        <span className="text-[10px] text-gray-400 uppercase tracking-wider">{item.location}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="px-5 py-4 text-gray-400 text-xs text-center">No matching route routes found</div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Action Controls */}
        <div className="flex items-center gap-3 sm:gap-4 lg:gap-6">
          {/* Top Row Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13px] font-bold whitespace-nowrap">
            {desktopTopLinks.map((item, i) => (
              <Link key={i} to={item.path} className="hover:text-cyan-500 flex items-center gap-1.5 transition-colors text-gray-600 group">
                {item.icon && item.icon}
                <span className="relative pb-0.5 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-cyan-500 after:transition-all group-hover:after:w-full">{item.name}</span>
              </Link>
            ))}
          </div>

          {/* Mobile Utility Toggles */}
          <button onClick={() => setIsSearchOpen(!isSearchOpen)} className="p-1.5 lg:hidden focus:outline-none hover:bg-white/10 active:scale-95 rounded-lg transition-all">
            {isSearchOpen ? <X className="w-5 h-5 text-white" /> : <Search className="w-5 h-5 text-white" />}
          </button>
          
          {/* Desktop Login / Dashboard / User Buttons */}
          {!isAdminRoute && (
            <>
              {/* Admin Panel button if admin is logged in */}
              {adminUser && adminUser.role === 'admin' && (
                <Link
                  to="/admin"
                  className="hidden lg:flex items-center gap-2 bg-[#00bcd4] text-white border border-[#00bcd4] px-4 py-1.5 rounded-full text-[12px] font-black hover:bg-[#00acc1] transition-all duration-300 active:scale-95 shadow-lg shadow-cyan-500/20"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-yellow-300" />
                  Admin Panel
                </Link>
              )}

              {/* User avatar + dropdown if logged in */}
              {currentUser ? (
                <div className="hidden lg:block relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 border-2 border-cyan-400 px-3 py-1 rounded-full text-[12px] font-black transition-all duration-300 active:scale-95 bg-cyan-500/10 text-cyan-600 hover:bg-cyan-500/20 cursor-pointer"
                  >
                    <div className="w-6 h-6 rounded-full bg-cyan-500 flex items-center justify-center text-white text-[10px] font-black">
                      {currentUser.name?.charAt(0)?.toUpperCase()}
                    </div>
                    {currentUser.name?.split(' ')[0]}
                  </button>
                  {showUserMenu && (
                    <div className="absolute top-[120%] right-0 w-48 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 z-50">
                      <Link to="/profile" onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-bold text-gray-700 hover:bg-cyan-50 hover:text-cyan-600 transition">
                        <User className="w-3.5 h-3.5" /> My Profile
                      </Link>
                      <Link to="/profile" onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-bold text-gray-700 hover:bg-cyan-50 hover:text-cyan-600 transition">
                        <ShieldCheck className="w-3.5 h-3.5" /> My Bookings
                      </Link>
                      <hr className="my-1 border-gray-100" />
                      <button onClick={() => {
                        localStorage.removeItem('userToken');
                        localStorage.removeItem('currentUser');
                        setCurrentUser(null);
                        setShowUserMenu(false);
                        window.location.reload();
                      }} className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-bold text-red-500 hover:bg-red-50 w-full cursor-pointer transition">
                        <LogOut className="w-3.5 h-3.5" /> Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                /* Show Login button if no user is logged in */
                !adminUser && (
                  <button
                    onClick={() => navigate("/admin/login")}
                    className="hidden lg:flex items-center gap-2 border-2 border-cyan-400 text-cyan-500 px-4 py-1.5 rounded-full text-[12px] font-black hover:bg-cyan-500 hover:text-white transition-all duration-300 active:scale-95 shadow-sm shadow-cyan-100 cursor-pointer"
                  >
                    <User className="w-3.5 h-3.5" />
                    Login
                  </button>
                )
              )}
            </>
          )}

          {/* Global Sidebar Opener Mobile/Tablet Toggle */}
          <button onClick={() => setIsMenuOpen(true)} className="lg:hidden focus:outline-none p-1 hover:bg-white/10 rounded-lg active:scale-95 transition-all">
            <Menu className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
          </button>
        </div>
      </div>

      {/* --- MOBILE SEARCH OVERLAY — slides DOWN from above navbar --- */}
      <div
        className={`lg:hidden fixed left-0 right-0 z-[10000] transition-all duration-300 ease-in-out ${
          isSearchOpen
            ? "top-0 opacity-100 pointer-events-auto"
            : "-top-28 opacity-0 pointer-events-none"
        }`}
        ref={suggestionRef}
      >
        {/* Backdrop */}
        {isSearchOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-[-1]"
            onClick={() => { setIsSearchOpen(false); setShowSuggestions(false); }}
          />
        )}

        {/* Search Panel */}
        <div className="bg-white shadow-2xl border-b-2 border-cyan-400 px-4 py-4">
          <div className="relative flex items-center gap-2">
            <Search className="absolute left-4 w-4 h-4 text-cyan-500 pointer-events-none" />
            <input
              type="text"
              autoFocus={isSearchOpen}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearch}
              onFocus={() => searchQuery.length > 0 && setShowSuggestions(true)}
              placeholder="Where do you want to go?"
              className="w-full bg-gray-50 rounded-full py-3 pl-10 pr-12 text-sm outline-none focus:ring-2 focus:ring-cyan-400/30 text-gray-800 border border-gray-200 focus:border-cyan-400 transition-all"
            />
            <button
              onClick={() => { setIsSearchOpen(false); setSearchQuery(""); setShowSuggestions(false); }}
              className="absolute right-3 p-1 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>
          </div>

          {/* Suggestions dropdown */}
          {showSuggestions && (
            <div className="mt-2 bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden max-h-[55vh] overflow-y-auto">
              {isLoading ? (
                <div className="px-5 py-4 text-gray-400 text-xs italic text-center flex items-center justify-center gap-2">
                  <div className="w-3 h-3 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
                  Searching destinations...
                </div>
              ) : suggestions.length > 0 ? (
                suggestions.map((item) => (
                  <div
                    key={item._id}
                    onMouseDown={(e) => handleSearch(e, item)}
                    className="px-5 py-3.5 hover:bg-cyan-50 active:bg-cyan-100 cursor-pointer flex items-center gap-3 border-b border-gray-50 last:border-0 transition-colors"
                  >
                    <MapPin className={`w-4 h-4 flex-shrink-0 ${item.isStatic ? 'text-amber-500' : 'text-gray-300'}`} />
                    <div className="flex flex-col text-left">
                      <span className="text-[13px] font-bold text-gray-700">{item.title}</span>
                      <span className="text-[10px] text-gray-400 uppercase tracking-wider">{item.location}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="px-5 py-4 text-gray-400 text-xs text-center">No results found</div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* --- DESKTOP CATEGORY BAR --- */}
      <div className="hidden lg:block bg-[#00A9C6] text-white relative z-[999] shadow-md">
        <div className="flex justify-center gap-2 xl:gap-4 text-[14px] font-bold">
          {mobileLinks.slice(0, 3).concat([{name: "Gift Cards", path: "/giftCards"}, {name: "Events & Festivals", path: "/eventsFestivalsPage"}, {name: "Weekend Getaways", path: "/weekendGetawaysPage"}]).map((link, i) => (
            <div
              key={i}
              className="relative py-3.5 px-3 group"
              onMouseEnter={() => link.hasRows && setActiveHover(link.name)}
              onMouseLeave={() => setActiveHover(null)}
            >
              {link.hasRows ? (
                <div className="flex items-center gap-1 cursor-pointer text-white/90 hover:text-white transition-colors tracking-wide select-none">
                  <span>{link.name}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeHover === link.name ? "rotate-180 text-yellow-300" : "text-white/70"}`} />
                </div>
              ) : (
                <Link to={link.path} className="block text-white/90 hover:text-white transition-all relative after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[2px] after:bg-yellow-300 after:transition-all group-hover:after:w-full tracking-wide">
                  {link.name}
                </Link>
              )}

              {/* Dropdown per item */}
              {link.hasRows && (
                <div className={`absolute top-full left-0 w-64 bg-white shadow-2xl rounded-b-xl py-2 text-gray-700 border-t-2 border-cyan-500 transition-all duration-300 origin-top transform ${
                  activeHover === link.name
                    ? "opacity-100 translate-y-0 visible"
                    : "opacity-0 -translate-y-2 invisible pointer-events-none"
                } z-[9999]`}>
                  {dropdownData[link.name]?.map((subItem) => (
                    <Link
                      key={subItem}
                      to={pathMap[subItem] || `/tripsPage?search=${encodeURIComponent(subItem)}`}
                      className="block px-6 py-2.5 hover:bg-cyan-50 hover:text-cyan-600 text-[13px] font-bold transition-colors duration-200"
                      onClick={() => setActiveHover(null)}
                    >
                      {subItem}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* --- UNIVERSAL MOBILE DRAWER SIDEBAR --- */}
      <div 
        className={`fixed inset-0 bg-black/60 z-[100] transition-opacity duration-300 lg:hidden ${isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`} 
        onClick={() => setIsMenuOpen(false)} 
      />
      <div className={`fixed top-0 right-0 h-full w-[85%] max-w-[320px] bg-white z-[110] transform transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] lg:hidden flex flex-col shadow-2xl ${isMenuOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="p-4 border-b flex justify-between items-center bg-gray-50/80">
          <div className="flex items-center gap-2">
            <div className="bg-[#00A9C6] text-white p-1.5 rounded-lg shadow-sm">
              <Mountain className="w-5 h-5" />
            </div>
            <span className="font-black text-base tracking-wider uppercase text-gray-800">
              Wander<span className="text-[#00A9C6]">On</span>
            </span>
          </div>
          <X className="w-6 h-6 text-gray-400 cursor-pointer hover:scale-110 active:scale-90 transition-all" onClick={() => setIsMenuOpen(false)} />
        </div>
        
        <div className="flex-1 overflow-y-auto py-2 px-2 space-y-0.5 [scrollbar-width:none]">
          {mobileLinks.map((link, idx) => (
            <div key={idx} className="w-full">
              {link.hasRows ? (
                <div className="rounded-xl overflow-hidden transition-all">
                  <button 
                    onClick={() => setMobileDropdown(mobileDropdown === link.name ? null : link.name)}
                    className={`w-full flex justify-between items-center px-4 py-3 font-bold text-sm rounded-xl transition-all ${mobileDropdown === link.name ? "bg-cyan-50 text-cyan-600" : "text-gray-700 hover:bg-gray-50"}`}
                  >
                    <span className="tracking-wide">{link.name}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${mobileDropdown === link.name ? "rotate-180 text-cyan-500" : "text-gray-400"}`} />
                  </button>
                  
                  {/* Accordion smooth expansion logic */}
                  <div className={`transition-all duration-300 overflow-hidden ${mobileDropdown === link.name ? "max-h-[300px] opacity-100 my-1" : "max-h-0 opacity-0 pointer-events-none"}`}>
                    <div className="bg-slate-50 rounded-xl mx-1 py-1.5 border border-slate-100">
                      {dropdownData[link.name].map((sub) => (
                        <Link 
                          key={sub} 
                          to={pathMap[sub] || `/tripsPage?search=${encodeURIComponent(sub)}`} 
                          onClick={() => setIsMenuOpen(false)}
                          className="block px-6 py-2.5 text-xs text-gray-600 font-bold hover:text-cyan-600 hover:bg-cyan-50/50 transition-colors"
                        >
                          {sub}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link 
                  to={link.path} 
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 text-gray-700 font-bold text-sm hover:bg-gray-50 rounded-xl transition-all active:translate-x-1"
                >
                  {link.icon && <span className="text-cyan-500 flex-shrink-0 transition-transform group-hover:scale-110">{link.icon}</span>}
                  {link.icon === undefined && link.icon !== null && link.name === "Gift Cards" && <span className="flex-shrink-0 text-base">🎁</span>}
                  <span className="tracking-wide">{link.name}</span>
                  {link.badge && <span className="ml-auto text-[9px] bg-red-500 text-white font-black px-2 py-0.5 rounded-full animate-pulse">{link.badge}</span>}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* Global Standalone Mobile Footer Trigger */}
        <div className="p-4 border-t bg-gray-50/90 shadow-inner space-y-2">
          {/* Mobile user login/profile button */}
          {currentUser ? (
            <div className="flex items-center gap-3 mb-2">
              <Link to="/profile" onClick={() => setIsMenuOpen(false)}
                className="flex-1 flex items-center gap-3 bg-cyan-50 text-cyan-700 py-3 rounded-xl font-black justify-center transition-all text-sm">
                <div className="w-7 h-7 rounded-full bg-cyan-500 flex items-center justify-center text-white text-xs font-black">
                  {currentUser.name?.charAt(0)?.toUpperCase()}
                </div>
                My Profile
              </Link>
              <button onClick={() => {
                localStorage.removeItem('userToken');
                localStorage.removeItem('currentUser');
                setCurrentUser(null);
                setIsMenuOpen(false);
                window.location.reload();
              }} className="p-3 rounded-xl bg-red-50 text-red-500 transition cursor-pointer">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            !adminUser && (
              <button onClick={() => { navigate("/admin/login"); setIsMenuOpen(false); }}
                className="w-full flex items-center gap-3 bg-cyan-50 text-cyan-700 py-3 rounded-xl font-black justify-center transition-all text-sm mb-2 cursor-pointer">
                <User className="w-4 h-4" />
                Login / Sign Up
              </button>
            )
          )}
          <a href="tel:+918595650016" className="flex items-center gap-3 text-white bg-[#00A9C6] active:bg-cyan-600 active:scale-98 py-3.5 rounded-xl font-black justify-center transition-all shadow-lg shadow-cyan-500/20">
            <Phone className="w-4 h-4 fill-current animate-bounce" />
            <span className="text-xs tracking-widest uppercase">+91-8595650016</span>
          </a>
        </div>
      </div>

      {/* User Auth Modal */}
      <UserAuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={(user) => setCurrentUser(user)}
      />
    </nav>
  );
}