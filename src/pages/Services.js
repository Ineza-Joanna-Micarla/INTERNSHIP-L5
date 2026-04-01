import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const Services = () => {
    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({ PackageName: '', PackageDescription: '', PackagePrice: '' });

    // 1. Centralized API Config (Frontend 5001 -> Backend 5000)
    const API_URL = "http://localhost:5000/api/packages";

    const fetchPackages = useCallback(async () => {
        try {
            const res = await axios.get(API_URL);
            setPackages(res.data);
        } catch (err) {
            console.error("Connection failed to Port 5000", err);
        }
    }, [API_URL]);

    useEffect(() => { fetchPackages(); }, [fetchPackages]);

    // 2. Optimized Form Handler
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post(API_URL, form);
            setForm({ PackageName: '', PackageDescription: '', PackagePrice: '' });
            fetchPackages();
            alert("New Package Added!");
        } catch (err) {
            alert("Error: Check if Backend is running on 5000");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div>
                <h2 className="text-3xl font-black text-white uppercase tracking-tighter">
                    Service <span className="text-cyan-500">Packages</span>
                </h2>
                <div className="h-1 w-20 bg-cyan-500 mt-2"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Section A: Registration Form (4 Cols) */}
                <div className="lg:col-span-4">
                    <form onSubmit={handleSubmit} className="bg-slate-900 p-6 rounded-[2rem] border border-slate-800 space-y-4 shadow-xl">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Create New Package</p>
                        
                        <input 
                            type="text" placeholder="Package Name (e.g. Body Wash)" 
                            className="w-full bg-white text-black p-4 rounded-2xl font-bold outline-none"
                            value={form.PackageName} onChange={e => setForm({...form, PackageName: e.target.value})} required 
                        />
                        
                        <textarea 
                            placeholder="Description of service..." 
                            className="w-full bg-white text-black p-4 rounded-2xl font-bold h-28 outline-none"
                            value={form.PackageDescription} onChange={e => setForm({...form, PackageDescription: e.target.value})} required 
                        />
                        
                        <input 
                            type="number" placeholder="Cost (RWF)" 
                            className="w-full bg-white text-black p-4 rounded-2xl font-black text-xl outline-none"
                            value={form.PackagePrice} onChange={e => setForm({...form, PackagePrice: e.target.value})} required 
                        />

                        <button className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-black py-4 rounded-2xl uppercase tracking-widest transition-all">
                            {loading ? "Saving..." : "Save Package"}
                        </button>
                    </form>
                </div>

                {/* Section B: Package Grid (8 Cols) */}
                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {packages.map((pkg) => (
                        <div key={pkg.PackageNumber} className="bg-slate-900 border border-slate-800 p-6 rounded-3xl group hover:border-cyan-500/50 transition-all">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-lg font-black text-white uppercase">{pkg.PackageName}</h3>
                                <span className="text-cyan-400 font-black text-sm">{pkg.PackagePrice} RWF</span>
                            </div>
                            <p className="text-slate-500 text-xs leading-relaxed italic">{pkg.PackageDescription}</p>
                            <div className="mt-4 flex items-center text-[9px] font-bold text-slate-700 uppercase tracking-widest">
                                <span className="w-2 h-2 rounded-full bg-cyan-500 mr-2 shadow-[0_0_8px_cyan]"></span>
                                Active Service
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Services;