import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalRevenue: 0,
    activeWashes: 0,
    totalCars: 0
  });
  const [loading, setLoading] = useState(true);

  const API_URL = "http://127.0.0.1:5000/api/dashboard/stats";

  const fetchStats = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get(API_URL);
      console.log("Dashboard Data Received:", res.data); // CHECK YOUR BROWSER CONSOLE
      
      setStats({
        totalRevenue: Number(res.data.totalRevenue) || 0,
        activeWashes: Number(res.data.activeWashes) || 0,
        totalCars: Number(res.data.totalCars) || 0
      });
    } catch (err) {
      console.error("Dashboard Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
    // Auto-refresh every 30 seconds to keep data live
    const interval = setInterval(fetchStats, 30000);
    return () => clearInterval(interval);
  }, [fetchStats]);

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">
            SmartPark <span className="text-cyan-500">Car Wash</span>
          </h2>
          <p className="text-slate-500 font-bold text-[10px] tracking-[0.4em] uppercase">Live Business Intelligence</p>
        </div>
        <button 
          onClick={fetchStats}
          className={`px-6 py-2 rounded-full font-black text-[10px] uppercase transition-all ${
            loading ? 'bg-slate-800 text-slate-500' : 'bg-cyan-600 text-white hover:bg-cyan-400'
          }`}
        >
          {loading ? 'Syncing...' : 'Refresh Hub'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* REVENUE */}
        <div className="bg-slate-900 p-8 rounded-[2.5rem] border border-slate-800 shadow-2xl relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-green-500/5 rounded-full blur-2xl group-hover:bg-green-500/10 transition-all"></div>
          <h3 className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-2">Total Revenue</h3>
          <p className="text-5xl font-black text-white">{stats.totalRevenue.toLocaleString()} <span className="text-sm text-green-500">RWF</span></p>
        </div>

        {/* WASHES TODAY */}
        <div className="bg-slate-900 p-8 rounded-[2.5rem] border border-slate-800 shadow-2xl relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-all"></div>
          <h3 className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-2">Washes (Today)</h3>
          <p className="text-5xl font-black text-white">{stats.activeWashes}</p>
        </div>

        {/* REGISTERED CARS */}
        <div className="bg-slate-900 p-8 rounded-[2.5rem] border border-slate-800 shadow-2xl relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl group-hover:bg-purple-500/10 transition-all"></div>
          <h3 className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-2">Cars</h3>
          <p className="text-5xl font-black text-white">{stats.totalCars}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;