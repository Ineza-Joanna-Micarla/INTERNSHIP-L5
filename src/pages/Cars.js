import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Cars = () => {
    // 1. State Management
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({ 
        PlateNumber: '', 
        CarType: '', 
        CarSize: '', 
        DriverName: '', 
        PhoneNumber: '' 
    });

    // 2. API Configuration (Frontend 5001 -> Backend 5000)
    const API_URL = "http://localhost:5000/api/cars";

    // 3. Fetch Data from Database
    const fetchCars = async () => {
        try {
            const res = await axios.get(API_URL);
            setCars(res.data);
        } catch (err) {
            console.error("Failed to fetch cars from Port 5000:", err);
        }
    };

    useEffect(() => {
        fetchCars();
    }, []);

    // 4. Handle Input Changes
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // 5. Submit Registration
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post(API_URL, form);
            alert("Vehicle successfully registered in the system!");
            // Reset Form
            setForm({ 
                PlateNumber: '', 
                CarType: '', 
                CarSize: '', 
                DriverName: '', 
                PhoneNumber: '' 
            });
            // Refresh List
            fetchCars();
        } catch (err) {
            alert("Error: Ensure your Node.js server is running on Port 5000.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 space-y-10 animate-in fade-in duration-700">
            {/* Header Section */}
            <div className="border-l-4 border-cyan-500 pl-4">
                <h2 className="text-4xl font-black text-white uppercase tracking-tighter">
                    Vehicle <span className="text-cyan-500">Registration</span>
                </h2>
                <p className="text-slate-500 text-xs mt-1 font-bold uppercase tracking-widest">
                    SmartPark Rubavu Management System
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                
                {/* Registration Form Column */}
                <div className="space-y-6">
                    <form onSubmit={handleSubmit} className="bg-slate-900 p-8 rounded-[2.5rem] border border-slate-800 shadow-2xl space-y-5">
                        <div className="pb-2 border-b border-slate-800 mb-4">
                            <p className="text-[10px] font-black text-cyan-500 uppercase tracking-[0.3em]">New Entry Form</p>
                        </div>

                        {/* License Plate Input */}
                        <div>
                            <label className="text-[10px] font-black text-slate-500 uppercase ml-2 mb-1 block">License Plate</label>
                            <input 
                                name="PlateNumber"
                                type="text"
                                className="w-full bg-white text-black p-4 rounded-2xl font-bold border-2 border-transparent focus:border-cyan-500 outline-none uppercase placeholder:text-slate-300"
                                placeholder="e.g. RAE 123 A"
                                value={form.PlateNumber}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {/* Car Type Input */}
                        <div>
                            <label className="text-[10px] font-black text-slate-500 uppercase ml-2 mb-1 block">Vehicle Model/Type</label>
                            <input 
                                name="CarType"
                                type="text"
                                className="w-full bg-white text-black p-4 rounded-2xl font-bold border-2 border-transparent focus:border-cyan-500 outline-none placeholder:text-slate-300"
                                placeholder="e.g. Toyota Hilux"
                                value={form.CarType}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {/* Car Size Selection */}
                        <div>
                            <label className="text-[10px] font-black text-slate-500 uppercase ml-2 mb-1 block">Vehicle Size</label>
                            <select 
                                name="CarSize"
                                className="w-full bg-white text-black p-4 rounded-2xl font-bold border-2 border-transparent focus:border-cyan-500 outline-none cursor-pointer"
                                value={form.CarSize}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Size...</option>
                                <option value="Small">Small (Sedan/Hatchback)</option>
                                <option value="Medium">Medium (SUV/Jeep)</option>
                                <option value="Large">Large (Truck/Bus)</option>
                            </select>
                        </div>

                        {/* Driver Name Input */}
                        <div>
                            <label className="text-[10px] font-black text-slate-500 uppercase ml-2 mb-1 block">Driver Full Name</label>
                            <input 
                                name="DriverName"
                                type="text"
                                className="w-full bg-white text-black p-4 rounded-2xl font-bold border-2 border-transparent focus:border-cyan-500 outline-none placeholder:text-slate-300"
                                placeholder="Enter Name"
                                value={form.DriverName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {/* Phone Number Input */}
                        <div>
                            <label className="text-[10px] font-black text-slate-500 uppercase ml-2 mb-1 block">Contact Number</label>
                            <input 
                                name="PhoneNumber"
                                type="text"
                                className="w-full bg-white text-black p-4 rounded-2xl font-bold border-2 border-transparent focus:border-cyan-500 outline-none placeholder:text-slate-300"
                                placeholder="078..."
                                value={form.PhoneNumber}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button 
                            type="submit" 
                            disabled={loading}
                            className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-black py-5 rounded-2xl uppercase tracking-widest transition-all shadow-lg shadow-cyan-900/40 active:scale-95"
                        >
                            {loading ? 'Processing...' : 'Register Vehicle'}
                        </button>
                    </form>
                </div>

                {/* Registered Cars List Column */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] overflow-hidden shadow-2xl">
                        <div className="p-6 bg-slate-950/50 border-b border-slate-800 flex justify-between items-center">
                            <h3 className="text-white font-black uppercase text-sm tracking-widest">Live Registry</h3>
                            <span className="bg-cyan-500/10 text-cyan-400 text-[10px] font-black px-3 py-1 rounded-full uppercase">
                                {cars.length} Vehicles Total
                            </span>
                        </div>
                        
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-slate-950 text-[10px] text-slate-500 uppercase font-black tracking-widest">
                                    <tr>
                                        <th className="p-6">Plate</th>
                                        <th className="p-6">Model</th>
                                        <th className="p-6">Size</th>
                                        <th className="p-6">Driver</th>
                                        <th className="p-6">Phone</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    {cars.length > 0 ? cars.map((car, index) => (
                                        <tr key={index} className="border-t border-slate-800 hover:bg-slate-800/30 transition-colors">
                                            <td className="p-6 font-black text-cyan-400 uppercase">{car.PlateNumber}</td>
                                            <td className="p-6 font-bold text-white">{car.CarType}</td>
                                            <td className="p-6 text-slate-400 font-medium">{car.CarSize}</td>
                                            <td className="p-6 font-bold text-white">{car.DriverName}</td>
                                            <td className="p-6 text-slate-500 font-mono italic">{car.PhoneNumber}</td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td colSpan="5" className="p-20 text-center text-slate-700 font-black uppercase italic tracking-tighter text-xl">
                                                No vehicles found in database
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cars;