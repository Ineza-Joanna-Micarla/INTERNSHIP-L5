import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const ServiceRecord = () => {
  const [records, setRecords] = useState([]);
  const [packages, setPackages] = useState([]);
  const [cars, setCars] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ 
    PlateNumber: '', 
    PackageNumber: '', 
    ServiceDate: new Date().toISOString().split('T')[0] 
  });

  const API_BASE = "http://localhost:5000/api";

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [resS, resP, resC] = await Promise.all([
        axios.get(`${API_BASE}/services`),
        axios.get(`${API_BASE}/packages`),
        axios.get(`${API_BASE}/cars`)
      ]);
      
      // Ensure we are setting arrays even if the DB returns null
      setRecords(resS.data || []);
      setPackages(resP.data || []);
      setCars(resC.data || []);
    } catch (err) { 
      console.error("Data Retrieval Error:", err); 
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!form.PlateNumber || !form.PackageNumber) return alert("Please select both a car and a package!");
    
    try {
      await axios.post(`${API_BASE}/services`, form);
      alert("Wash Assigned Successfully!");
      setForm({ ...form, PlateNumber: '', PackageNumber: '' });
      fetchData(); // Refresh the queue
    } catch (err) { 
      alert("Assignment Failed. Ensure the car is registered first."); 
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-700">
      <div className="border-l-4 border-purple-500 pl-6">
        <h2 className="text-4xl font-black text-white uppercase tracking-tighter">Assign <span className="text-purple-500">Wash Task</span></h2>
        <p className="text-slate-500 font-bold text-xs uppercase tracking-[0.3em]">Step-by-step service management</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4">
          <form onSubmit={handleSubmit} className="bg-slate-900 p-8 rounded-[2.5rem] border border-slate-800 space-y-6 shadow-2xl">
            
            <div>
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">1. Select Registered Car</label>
              <select 
                className="w-full bg-white text-black p-4 rounded-2xl font-bold uppercase outline-none focus:ring-4 ring-purple-500/20"
                value={form.PlateNumber} 
                onChange={e => setForm({...form, PlateNumber: e.target.value})} 
                required
              >
                <option value="">-- {loading ? "Loading..." : "Select Car Plate"} --</option>
                {cars.map((c) => (
                    <option key={c.PlateNumber} value={c.PlateNumber}>
                        {c.PlateNumber} ({c.CarType})
                    </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">2. Choose Wash Package</label>
              <select 
                className="w-full bg-white text-black p-4 rounded-2xl font-bold uppercase outline-none focus:ring-4 ring-purple-500/20"
                value={form.PackageNumber} 
                onChange={e => setForm({...form, PackageNumber: e.target.value})} 
                required
              >
                <option value="">-- {loading ? "Loading..." : "Select Service"} --</option>
                {packages.map((p) => (
                    <option key={p.PackageNumber} value={p.PackageNumber}>
                        {p.PackageName} - {p.PackagePrice} RWF
                    </option>
                ))}
              </select>
            </div>

            <button type="submit" className="w-full bg-purple-600 hover:bg-purple-500 text-white font-black py-5 rounded-2xl uppercase tracking-widest transition-all shadow-lg shadow-purple-900/40">
              Confirm Assignment
            </button>
          </form>
        </div>

        <div className="lg:col-span-8 space-y-4">
            <div className="flex justify-between items-center px-2">
                <h3 className="text-slate-500 font-black text-[10px] uppercase tracking-widest">Today's Active Queue</h3>
                <span className="bg-slate-800 text-slate-400 text-[10px] px-3 py-1 rounded-full font-bold">{records.length} CARS WAITING</span>
            </div>

            <div className="grid grid-cols-1 gap-3 overflow-y-auto max-h-[600px] pr-2 custom-scrollbar">
                {records.length > 0 ? records.map((r, i) => (
                    <div key={i} className="bg-slate-900 border border-slate-800 p-5 rounded-[2rem] flex justify-between items-center hover:border-purple-500/50 transition-all group">
                        <div className="flex items-center gap-5">
                            <div className="w-12 h-12 rounded-2xl bg-purple-600/10 flex items-center justify-center text-purple-500 font-black text-lg">
                                {i + 1}
                            </div>
                            <div>
                                <h4 className="text-xl font-black text-white uppercase">{r.PlateNumber}</h4>
                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">{r.PackageName || "Standard Wash"}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <span className="block text-[10px] font-black text-slate-600 uppercase">Assigned At</span>
                            <span className="text-sm font-mono text-slate-400 font-bold">{new Date(r.ServiceDate).toLocaleDateString()}</span>
                        </div>
                    </div>
                )) : (
                    <div className="text-center py-20 bg-slate-900/50 rounded-[3rem] border-2 border-dashed border-slate-800">
                        <p className="text-slate-600 font-bold uppercase tracking-widest text-xs">Queue is empty</p>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceRecord;