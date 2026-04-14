import React from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  axios.defaults.withCredentials = true;

  const handleLogout = async () => {
    try {
      await axios.get('http://localhost:5000/api/logout');
      if (onLogout) onLogout(); 
      navigate('/login');
    } catch (err) {
      console.error("Logout failed:", err);
      if (onLogout) onLogout();
      navigate('/login');
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/70 border-b border-slate-100 px-8 py-4 flex justify-between items-center font-sans">
      
      {/* 1. St. Luke Branding */}
      <div className="flex items-center gap-4 group cursor-default">
        <div className="bg-gradient-to-tr from-cyan-500 to-emerald-500 p-2.5 rounded-2xl shadow-lg shadow-cyan-200">
          <span className="text-white text-xl">🏥</span>
        </div>
        <div>
          <h1 className="text-xl font-black text-slate-800 leading-none tracking-tight">St. Luke</h1>
          <p className="text-[9px] font-black text-cyan-600 uppercase tracking-[0.25em] mt-1">
            Medical Registry System
          </p>
        </div>
      </div>

      {/* 2. User Info & Session Controls */}
      <div className="flex items-center gap-8">
        <div className="text-right hidden sm:block">
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-0.5">
            System Operator
          </p>
          <div className="flex items-center gap-2 justify-end">
             <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
             <p className="text-sm font-bold text-slate-700 tracking-tight">
               {user || "Unauthorized User"}
             </p>
          </div>
        </div>
        
        <div className="h-10 w-[1.5px] bg-slate-100 hidden sm:block"></div>

        <button 
          onClick={handleLogout}
          className="group flex items-center gap-3 bg-slate-50 hover:bg-red-50 text-slate-400 hover:text-red-600 px-6 py-3 rounded-2xl transition-all duration-500 border border-transparent hover:border-red-100 active:scale-95 shadow-sm"
        >
          <span className="text-[10px] font-black uppercase tracking-widest">Terminate Session</span>
          <span className="text-lg group-hover:translate-x-1 transition-transform duration-300">🚪</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;