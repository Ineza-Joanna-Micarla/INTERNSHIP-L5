import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();

  // Helper function to style active links
  const isActive = (path) => location.pathname === path;

  const linkStyle = (path) => `
    group flex items-center gap-4 px-8 py-4 transition-all duration-300 border-r-4
    ${isActive(path) 
      ? 'bg-cyan-50 border-cyan-500 text-cyan-700' 
      : 'border-transparent text-slate-500 hover:bg-slate-50 hover:text-slate-800'}
  `;

  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-white border-r border-slate-100 flex flex-col z-40 font-sans">
      
      {/* Branding Section */}
      <div className="p-8 mb-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-cyan-500 p-2 rounded-lg shadow-lg shadow-cyan-100">
            <span className="text-white text-xl">🏥</span>
          </div>
          <h1 className="text-xl font-black text-slate-800 tracking-tight">St. Luke</h1>
        </div>
        <p className="text-[9px] font-black text-cyan-600 uppercase tracking-[0.2em]">
          Medical Registry
        </p>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 overflow-y-auto pt-4">
        <Link to="/" className={linkStyle('/')}>
          <span className="text-lg">📊</span>
          <span className="text-xs font-bold uppercase tracking-widest">Dashboard</span>
        </Link>

        <Link to="/staff" className={linkStyle('/staff')}>
          <span className="text-lg">📋</span>
          <span className="text-xs font-bold uppercase tracking-widest">Staff Registry</span>
        </Link>

        <Link to="/add-staff" className={linkStyle('/add-staff')}>
          <span className="text-lg">👤</span>
          <span className="text-xs font-bold uppercase tracking-widest">Onboard Staff</span>
        </Link>

        <Link to="/departments" className={linkStyle('/departments')}>
          <span className="text-lg">🏢</span>
          <span className="text-xs font-bold uppercase tracking-widest">Departments</span>
        </Link>

        <Link to="/posts" className={linkStyle('/posts')}>
          <span className="text-lg">💼</span>
          <span className="text-xs font-bold uppercase tracking-widest">Job Posts</span>
        </Link>

        <Link to="/register" className={linkStyle('/register')}>
          <span className="text-lg">🔑</span>
          <span className="text-xs font-bold uppercase tracking-widest">System Access</span>
        </Link>
      </nav>

      {/* Footer Branding (Optional/Subtle) */}
      <div className="p-8 mt-auto">
        <p className="text-[8px] font-medium text-slate-300 uppercase tracking-[0.3em]">
          v2.0.26 Core
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;