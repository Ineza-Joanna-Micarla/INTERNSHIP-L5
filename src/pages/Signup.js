import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Signup = () => {
    const [form, setForm] = useState({ fullName: '', username: '', password: '' });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post("http://localhost:5000/api/signup", form);
            alert("Operator Account Created Successfully!");
            navigate('/login');
        } catch (err) {
            alert(err.response?.data?.error || "Registration failed. Username might be taken.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6 selection:bg-cyan-500/30">
            <div className="w-full max-w-md space-y-8 animate-in slide-in-from-bottom-10 duration-700">
                
                {/* BRANDING HEADER */}
                <div className="border-l-4 border-cyan-500 pl-6">
                    <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">
                        Staff <span className="text-cyan-500">Registry</span>
                    </h2>
                    <p className="text-slate-500 font-bold text-[10px] tracking-[0.4em] uppercase mt-1">
                        Create Operator Profile
                    </p>
                </div>

                {/* SIGNUP FORM */}
                <div className="bg-slate-900 p-10 rounded-[3rem] border border-slate-800 shadow-2xl relative overflow-hidden">
                    {/* Decorative background glow */}
                    <div className="absolute -left-20 -bottom-20 w-40 h-40 bg-cyan-500/5 rounded-full blur-3xl"></div>
                    
                    <form onSubmit={handleSignup} className="space-y-5 relative">
                        <div className="space-y-1">
                            <label className="text-[10px] font-black text-slate-500 uppercase ml-2 tracking-widest">Full Legal Name</label>
                            <input 
                                type="text" 
                                required
                                placeholder="John Doe"
                                className="w-full bg-slate-950 text-black p-4 rounded-2xl font-bold border border-slate-800 outline-none focus:ring-4 ring-cyan-500/10 transition-all"
                                onChange={(e) => setForm({...form, fullName: e.target.value})}
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] font-black text-slate-500 uppercase ml-2 tracking-widest">System Username</label>
                            <input 
                                type="text" 
                                required
                                placeholder="operator_01"
                                className="w-full bg-slate-950 text-black p-4 rounded-2xl font-bold border border-slate-800 outline-none focus:ring-4 ring-cyan-500/10 transition-all"
                                onChange={(e) => setForm({...form, username: e.target.value})}
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] font-black text-slate-500 uppercase ml-2 tracking-widest">Access Password</label>
                            <input 
                                type="password" 
                                required
                                placeholder="••••••••"
                                className="w-full bg-slate-950 text-black p-4 rounded-2xl font-bold border border-slate-800 outline-none focus:ring-4 ring-cyan-500/10 transition-all"
                                onChange={(e) => setForm({...form, password: e.target.value})}
                            />
                        </div>

                        <button 
                            disabled={loading}
                            className="w-full bg-white hover:bg-cyan-500 text-black hover:text-white font-black py-5 rounded-2xl uppercase tracking-widest transition-all shadow-lg mt-4 disabled:opacity-50"
                        >
                            {loading ? "Processing..." : "Register Operator"}
                        </button>
                    </form>
                </div>

                {/* FOOTER LINK */}
                <div className="text-center">
                    <p className="text-slate-600 text-[10px] font-black uppercase tracking-[0.2em]">
                        Already have access? 
                        <Link to="/login" className="text-cyan-500 hover:text-white ml-2 transition-colors">Login Now</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Signup;