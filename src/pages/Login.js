import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [form, setForm] = useState({ username: '', password: '' });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await axios.post("http://localhost:5000/api/login", form);
            
            // Store user info in localStorage to keep them logged in
            localStorage.setItem('user', JSON.stringify(res.data));
            
            // Navigate to the main dashboard
            navigate('/dashboard');
        } catch (err) {
            alert(err.response?.data?.error || "Login failed. Check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6 selection:bg-cyan-500/30">
            <div className="w-full max-w-md space-y-8 animate-in fade-in zoom-in-95 duration-700">
                
                {/* BRANDING HEADER */}
                <div className="text-center space-y-2">
                    <div className="inline-block bg-cyan-500/10 p-4 rounded-[2rem] mb-4">
                        <span className="text-4xl">🚿🥽</span>
                    </div>
                    <h1 className="text-5xl font-black text-black uppercase tracking-tighter italic">
                        Smart<span className="text-cyan-500">Park</span>
                    </h1>
                    <p className="text-slate-500 font-bold text-[10px] tracking-[0.4em] uppercase">
                        Management Terminal v3.0
                    </p>
                </div>

                {/* LOGIN FORM */}
                <div className="bg-slate-900 p-10 rounded-[3rem] border border-slate-800 shadow-2xl relative overflow-hidden">
                    {/* Decorative background glow */}
                    <div className="absolute -right-20 -top-20 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl"></div>
                    
                    <form onSubmit={handleLogin} className="space-y-6 relative">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-500 uppercase ml-2 tracking-widest">Operator Username</label>
                            <input 
                                type="text" 
                                required
                                placeholder="Admin_01"
                                className="w-full bg-slate-950 text-white p-5 rounded-2xl font-bold border border-slate-800 outline-none focus:ring-4 ring-cyan-500/20 transition-all placeholder:opacity-20"
                                value={form.username}
                                onChange={(e) => setForm({...form, username: e.target.value})}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-500 uppercase ml-2 tracking-widest">Security Password</label>
                            <input 
                                type="password" 
                                required
                                placeholder="••••••••"
                                className="w-full bg-slate-950 text-white p-5 rounded-2xl font-bold border border-slate-800 outline-none focus:ring-4 ring-cyan-500/20 transition-all placeholder:opacity-20"
                                value={form.password}
                                onChange={(e) => setForm({...form, password: e.target.value})}
                            />
                        </div>

                        <button 
                            disabled={loading}
                            className="w-full bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-800 text-white font-black py-5 rounded-2xl uppercase tracking-widest transition-all shadow-xl shadow-cyan-950/40 mt-4"
                        >
                            {loading ? "Authenticating..." : "Enter Terminal"}
                        </button>
                    </form>
                </div>

                {/* FOOTER LINKS */}
                <div className="flex justify-between items-center px-6">
                    <p className="text-slate-600 text-[10px] font-black uppercase tracking-widest">
                        New Staff? 
                        <Link to="/signup" className="text-cyan-500 hover:text-cyan-400 ml-2">Request Account</Link>
                    </p>
                    <div className="h-[1px] w-12 bg-slate-800"></div>
                </div>
            </div>
        </div>
    );
};

export default Login;