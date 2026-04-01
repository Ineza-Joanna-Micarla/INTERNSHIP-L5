import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Overview', path: '/dashboard' },
    { name: 'Vehicle Registry', path: '/cars' },
    { name: 'Wash Packages', path: '/services' },
    { name: 'Assign Wash', path: '/records' },
    { name: 'Sales & Billing', path: '/payments' },
    { name: 'Revenue Reports', path: '/reports' }
  ];

  const handleLogout = () => {
    localStorage.removeItem('user'); // Destroys the login session
    navigate('/login'); // Sends user back to login screen
  };

  return (
    <div className="w-64 h-screen bg-slate-950 border-r border-slate-900 p-6 fixed left-0 top-0 z-50 flex flex-col">
      <div className="mb-12 px-4">
        <h1 className="text-2xl font-black text-slate-900 tracking-tighter italic">
          SMART<span className="text-cyan-500">PARK</span>
        </h1>
      </div>
      
      <nav className="space-y-2 flex-1">
        {menuItems.map((item) => (
          <Link 
            key={item.path} 
            to={item.path}
            className={`block p-4 rounded-2xl font-bold uppercase text-[11px] tracking-widest transition-all ${
              location.pathname === item.path 
              ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-900/40' 
              : 'text-slate-500 hover:bg-slate-900 hover:text-white'
            }`}
          >
            {item.name}
          </Link>
        ))}
      </nav>

      {/* NEW LOGOUT SECTION */}
      <div className="pt-6 border-t border-slate-900">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center justify-between p-4 rounded-2xl font-black uppercase text-[11px] tracking-widest text-red-700 hover:bg-red-500/10 transition-all group"
        >
          <span>Exit System</span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;