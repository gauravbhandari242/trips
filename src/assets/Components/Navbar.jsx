import React, { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { 
  ChevronDown, Search, X, Menu, Phone, Calendar, 
  CreditCard, Users, Info, FileText, MapPin 
} from "lucide-react";

export default function Navbar() {
  const navigate = useNavigate();
  const suggestionRef = useRef(null); 
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeHover, setActiveHover] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null); // Track which mobile accordion is open
  
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Path Mapping for static pages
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
    "Meghalaya Adventure": "/destinations/meghalaya-Adventure",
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
          const res = await fetch(`http://localhost:5000/api/trips?search=${searchQuery}`);
          const result = await res.json();
          
          let dynamicMatches = [];
          if (result.success) {
            dynamicMatches = result.data;
          }

          setSuggestions([...staticMatches, ...dynamicMatches].slice(0, 8));
          setShowSuggestions(true);
        } catch (err) {
          console.error("Search failed", err);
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
  }, [searchQuery]);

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
    { name: "Upcoming Trips", path: "/upcoming", icon: <Calendar className="w-4 h-4 text-cyan-500" /> },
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
    { name: "Upcoming Trips", path: "/upcoming", icon: <Calendar className="w-4 h-4 text-cyan-500" /> },
    { name: "Corporate Tours", path: "/corporateTours", icon: <Users className="w-4 h-4 text-cyan-500" /> },
    { name: "Blogs", path: "/blogsPage", icon: <FileText className="w-4 h-4 text-cyan-500" /> },
    { name: "Payments", path: "/payments", icon: <CreditCard className="w-4 h-4 text-cyan-500" /> },
    { name: "About Us", path: "/aboutUs", icon: <Info className="w-4 h-4 text-cyan-500" /> },
  ];

  const dropdownData = {
    "International Trips": ["Europe", "Thailand", "Bali", "Vietnam", "Dubai", "Singapore"],
    "India Trips": ["Manali", "Ladakh", "Sikkim", "Goa", "Rajasthan", "Kerala"],
    "Group Tours": ["Spiti Expedition", "Meghalaya Adventure", "Kashmir Summer"],
  };

  return (
    <nav className="relative z-50 font-sans w-full bg-white">
      {/* --- TOP BAR --- */}
      <div className="bg-[#00A9C6] md:bg-white text-white md:text-gray-700 px-4 md:px-12 py-3 flex items-center justify-between shadow-sm relative z-30 h-14 md:h-16">
        <Link to="/" className="flex items-center flex-shrink-0">
          <img src="/logoo.avif" alt="logo" className="h-7 md:h-10 w-auto brightness-0 invert md:brightness-100 md:invert-0" />
        </Link>

        {/* Search Input Container - Desktop */}
        <div className="flex-1 flex justify-center md:justify-start px-2 relative" ref={suggestionRef}>
          <div className="md:hidden font-bold text-[13px] whitespace-nowrap">+91-9090403075</div>
          <div className="hidden md:flex items-center relative w-full max-w-[350px] mx-6">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearch}
              onFocus={() => searchQuery.length > 0 && setShowSuggestions(true)}
              placeholder="Where do you want to go?"
              className="w-full border border-gray-200 rounded-full py-2 px-5 pr-10 text-[13px] outline-none focus:border-cyan-400 transition-all text-gray-700"
            />
            <Search className="absolute right-4 w-4 h-4 text-cyan-500 cursor-pointer" onClick={(e) => handleSearch(e)} />
            
            {showSuggestions && (
              <div className="absolute top-[110%] left-0 w-full bg-white shadow-2xl rounded-2xl border border-gray-100 overflow-hidden py-2 z-50">
                {isLoading ? (
                  <div className="px-5 py-3 text-gray-400 text-xs italic text-center">Searching...</div>
                ) : suggestions.length > 0 ? (
                  suggestions.map((item) => (
                    <div 
                      key={item._id} 
                      onMouseDown={(e) => handleSearch(e, item)} 
                      className="px-5 py-3 hover:bg-cyan-50 cursor-pointer flex items-center gap-3 group"
                    >
                      <MapPin className={`w-4 h-4 ${item.isStatic ? 'text-yellow-500' : 'text-gray-300'} group-hover:text-cyan-500`} />
                      <div className="flex flex-col">
                        <span className="text-[13px] font-bold text-gray-700 group-hover:text-cyan-600">{item.title}</span>
                        <span className="text-[10px] text-gray-400 uppercase">{item.location}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="px-5 py-3 text-gray-400 text-xs text-center">No results found</div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-5">
          <div className="hidden lg:flex items-center gap-5 text-[13px] font-medium whitespace-nowrap">
            {desktopTopLinks.map((item, i) => (
              <Link key={i} to={item.path} className="hover:text-cyan-600 flex items-center gap-1.5 transition-colors">
                {item.icon && item.icon} {item.name}
              </Link>
            ))}
          </div>
          {/* Mobile Search Toggle */}
          <button onClick={() => setIsSearchOpen(!isSearchOpen)} className="p-1 md:hidden">
            {isSearchOpen ? <X className="w-5 h-5 text-white" /> : <Search className="w-5 h-5 text-white" />}
          </button>
          <div className="hidden md:flex items-center gap-2 border border-cyan-400 text-cyan-500 px-4 py-1.5 rounded-full text-[12px] font-bold cursor-pointer hover:bg-cyan-50 transition-colors">
            <Phone className="w-3.5 h-3.5 fill-current" /> +91-9090403075
          </div>
          <button onClick={() => setIsMenuOpen(true)} className="lg:hidden">
            <Menu className="w-7 h-7 text-white md:text-gray-700" />
          </button>
        </div>
      </div>

      {/* --- MOBILE SEARCH BAR (Updated to match Desktop) --- */}
      {isSearchOpen && (
        <div className="md:hidden bg-white px-4 py-2 border-b border-gray-100 animate-in slide-in-from-top duration-200 relative">
          <div className="relative">
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearch}
              onFocus={() => searchQuery.length > 0 && setShowSuggestions(true)}
              placeholder="Search destinations..."
              className="w-full bg-gray-100 rounded-lg py-2 px-4 pr-10 text-sm outline-none focus:ring-1 focus:ring-cyan-400"
            />
            <Search 
              className="absolute right-3 top-2.5 w-4 h-4 text-gray-400 cursor-pointer" 
              onClick={(e) => handleSearch(e)}
            />
          </div>

          {/* Mobile Suggestions Dropdown */}
          {showSuggestions && (
            <div className="absolute top-full left-0 w-full bg-white shadow-2xl border-t border-gray-100 overflow-hidden py-2 z-50">
              {isLoading ? (
                <div className="px-5 py-3 text-gray-400 text-xs italic text-center">Searching...</div>
              ) : suggestions.length > 0 ? (
                suggestions.map((item) => (
                  <div 
                    key={item._id} 
                    onMouseDown={(e) => handleSearch(e, item)} 
                    className="px-5 py-3 hover:bg-cyan-50 cursor-pointer flex items-center gap-3 group border-b border-gray-50 last:border-0"
                  >
                    <MapPin className={`w-4 h-4 ${item.isStatic ? 'text-yellow-500' : 'text-gray-300'}`} />
                    <div className="flex flex-col text-left">
                      <span className="text-[13px] font-bold text-gray-700">{item.title}</span>
                      <span className="text-[10px] text-gray-400 uppercase">{item.location}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="px-5 py-3 text-gray-400 text-xs text-center">No results found</div>
              )}
            </div>
          )}
        </div>
      )}

      {/* --- DESKTOP BOTTOM BAR --- */}
      <div className="hidden lg:block bg-[#00A9C6] text-white relative z-20">
        <div className="flex justify-center gap-8 text-[14px] font-semibold">
          {mobileLinks.slice(0, 3).concat([{name: "Gift Cards", path: "/giftCards"}, {name: "Events & Festivals", path: "/eventsFestivalsPage"}, {name: "Weekend Getaways", path: "/weekendGetawaysPage"}]).map((link, i) => (
            <div
              key={i}
              className="relative py-3 group"
              onMouseEnter={() => link.hasRows && setActiveHover(link.name)}
              onMouseLeave={() => setActiveHover(null)}
            >
              {link.hasRows ? (
                <div className="flex items-center gap-1.5 cursor-pointer hover:text-yellow-200 transition-colors">
                  {link.name}
                  <ChevronDown className={`w-4 h-4 transition-transform ${activeHover === link.name ? "rotate-180" : ""}`} />
                </div>
              ) : (
                <Link to={link.path} className="flex items-center gap-1.5 hover:text-yellow-200 transition-colors">
                  {link.name}
                </Link>
              )}

              {link.hasRows && activeHover === link.name && (
                <div className="absolute top-full left-0 w-56 bg-white shadow-xl rounded-b-lg py-3 text-gray-700 animate-in fade-in slide-in-from-top-2 duration-200">
                  {dropdownData[link.name]?.map((subItem) => (
                    <Link 
                      key={subItem} 
                      to={pathMap[subItem] || "#"} 
                      className="block px-6 py-2.5 hover:bg-cyan-50 hover:text-cyan-600 text-[13px] font-medium transition-colors"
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

      {/* --- MOBILE SIDEBAR --- */}
      <div 
        className={`fixed inset-0 bg-black/60 z-[100] transition-opacity lg:hidden ${isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`} 
        onClick={() => setIsMenuOpen(false)} 
      />
      <div className={`fixed top-0 right-0 h-full w-[85%] max-w-[350px] bg-white z-[110] transform transition-transform duration-300 lg:hidden flex flex-col ${isMenuOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="p-4 border-b flex justify-between items-center">
          <img src="/logoo.avif" alt="logo" className="h-8" />
          <X className="w-6 h-6 text-gray-500" onClick={() => setIsMenuOpen(false)} />
        </div>
        
        <div className="flex-1 overflow-y-auto py-4 px-2">
          {mobileLinks.map((link, idx) => (
            <div key={idx} className="mb-2">
              {link.hasRows ? (
                <div>
                  <button 
                    onClick={() => setMobileDropdown(mobileDropdown === link.name ? null : link.name)}
                    className="w-full flex justify-between items-center px-4 py-3 text-gray-700 font-bold text-sm hover:bg-gray-50 rounded-lg"
                  >
                    {link.name}
                    <ChevronDown className={`w-4 h-4 transition-transform ${mobileDropdown === link.name ? "rotate-180" : ""}`} />
                  </button>
                  {mobileDropdown === link.name && (
                    <div className="bg-gray-50 rounded-lg mx-2 mt-1 py-2">
                      {dropdownData[link.name].map((sub) => (
                        <Link 
                          key={sub} 
                          to={pathMap[sub]} 
                          onClick={() => setIsMenuOpen(false)}
                          className="block px-6 py-2 text-sm text-gray-600"
                        >
                          {sub}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link 
                  to={link.path} 
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 text-gray-700 font-bold text-sm hover:bg-gray-50 rounded-lg"
                >
                  {link.icon} {link.name}
                </Link>
              )}
            </div>
          ))}
        </div>

        <div className="p-4 border-t bg-gray-50">
          <div className="flex items-center gap-3 text-cyan-600 font-bold">
            <Phone className="w-5 h-5" />
            <span>+91-8595650016</span>
          </div>
        </div>
      </div>
    </nav>
  );
}