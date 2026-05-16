import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Search, Bell, User as UserIcon, LogOut, Shield, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSignOut = () => {
    logout();
    navigate('/');
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setIsSearchOpen(false);
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'TV Shows', path: '/?category=TV Shows' },
    { name: 'Movies', path: '/?category=Movies' },
    { name: 'New & Popular', path: '/?category=New' },
    { name: 'My List', path: '/?category=My List' },
  ];

  const currentCategory = new URLSearchParams(location.search).get('category') || 'Home';

  const notifications = [
    { id: 1, title: 'New Arrival', message: 'Big Buck Bunny is now streaming!', time: '2 hours ago' },
    { id: 2, title: 'Trending', message: 'Tears of Steel is getting popular.', time: '5 hours ago' },
    { id: 3, title: 'Account', message: 'Welcome to MovieHub Premium!', time: '1 day ago' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-[100] transition duration-500 px-6 md:px-16 py-4 flex justify-between items-center ${isScrolled ? 'bg-[#141414] shadow-xl' : 'bg-gradient-to-b from-black/80 to-transparent'}`}>
      <div className="flex items-center gap-10">
        <Link to="/" className="text-red-600 text-3xl md:text-4xl font-black tracking-tighter uppercase italic drop-shadow-md">
          MovieHub
        </Link>
        <div className="hidden lg:flex items-center gap-6 text-[14px]">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className={`transition duration-300 hover:text-gray-300 font-bold ${
                (link.name === 'Home' && !currentCategory) || currentCategory === link.name || (link.name === 'Home' && currentCategory === 'Home')
                  ? 'text-white' 
                  : 'text-gray-400'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-6 text-white">
        {/* Search Bar */}
        <div className="flex items-center gap-2">
          {isSearchOpen ? (
            <form onSubmit={handleSearchSubmit} className="relative flex items-center bg-black/60 border border-white/20 rounded px-3 py-1 animate-in slide-in-from-right-10 duration-300">
              <Search size={18} className="text-gray-400" />
              <input 
                type="text"
                placeholder="Titles, people, genres"
                className="bg-transparent border-none text-white text-sm px-2 py-1 focus:outline-none w-40 md:w-60"
                value={searchQuery}
                autoFocus
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value === '') {
                    navigate('/');
                  } else {
                    navigate(`/?search=${encodeURIComponent(e.target.value)}`);
                  }
                }}
              />
              <button type="button" onClick={handleClearSearch}>
                <X size={16} className="text-gray-400 hover:text-white" />
              </button>
            </form>
          ) : (
            <Search 
              className="cursor-pointer hover:scale-110 transition" 
              size={22} 
              onClick={() => setIsSearchOpen(true)}
            />
          )}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button 
            className="relative cursor-pointer hover:scale-110 transition pt-1"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell size={22} />
            <span className="absolute -top-1 -right-1 bg-red-600 text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">3</span>
          </button>
          
          {showNotifications && (
            <div className="absolute top-full right-0 mt-6 w-80 bg-black/95 border border-white/10 rounded-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
              <div className="p-4 border-b border-white/10 flex justify-between items-center">
                <span className="text-sm font-bold">Notifications</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest">Recent</span>
              </div>
              <div className="divide-y divide-white/5 max-h-96 overflow-y-auto">
                {notifications.map((notif) => (
                  <div key={notif.id} className="p-4 hover:bg-white/5 transition cursor-pointer">
                    <p className="text-sm font-bold text-white mb-1">{notif.title}</p>
                    <p className="text-xs text-gray-400 leading-tight mb-2">{notif.message}</p>
                    <p className="text-[10px] text-gray-600 uppercase font-black">{notif.time}</p>
                  </div>
                ))}
              </div>
              <div className="p-3 bg-white/5 text-center">
                <button className="text-[10px] font-bold text-gray-400 hover:text-white uppercase tracking-widest transition">Clear All</button>
              </div>
            </div>
          )}
        </div>
        
        {user ? (
          <div className="group relative flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-600 rounded flex items-center justify-center shadow-lg border border-white/10">
               <UserIcon size={20} />
            </div>
            <div className="absolute top-full right-0 mt-4 w-56 bg-black/95 border border-white/10 rounded-lg py-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 shadow-2xl backdrop-blur-md">
               <div className="px-4 py-2 border-b border-white/10 mb-2">
                 <p className="text-sm font-bold truncate">{user.username}</p>
                 <p className="text-[10px] text-gray-500 uppercase tracking-widest">{user.role}</p>
               </div>
               {user.role === 'admin' && (
                 <button 
                    onClick={() => navigate('/admin')}
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-white/10 flex items-center gap-3 transition"
                 >
                   <Shield size={16} className="text-blue-500" /> Admin Control
                 </button>
               )}
               <button 
                 onClick={handleSignOut}
                 className="w-full text-left px-4 py-2.5 text-sm hover:bg-white/10 flex items-center gap-3 transition text-red-400"
               >
                 <LogOut size={16} /> Sign out of MovieHub
               </button>
            </div>
          </div>
        ) : (
          <button 
            onClick={() => navigate('/login')}
            className="bg-red-600 px-6 py-2 rounded text-sm font-black hover:bg-red-700 transition shadow-lg shadow-red-600/20 active:scale-95"
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
