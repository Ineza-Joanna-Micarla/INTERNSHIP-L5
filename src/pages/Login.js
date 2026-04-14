import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({ Username: '', Password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Crucial for session handling
  axios.defaults.withCredentials = true;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5000/api/login', formData);

      if (res.data.loggedIn) {
        console.log("Login successful, data received:", res.data);

        // --- DATA MAPPING FIX ---
        // We ensure these keys match exactly what handleLogin in App.js expects
        onLogin({
          username: res.data.user,    // Matches handleLogin (userData.username)
          postID: res.data.postID     // Matches handleLogin (userData.postID)
        });

        // Small delay to let App.js finish updating state before we navigate
        setTimeout(() => {
          navigate('/');
        }, 100);
      }
    } catch (err) {
      console.error("Login error details:", err);
      setError(err.response?.data?.error || "Invalid credentials or server offline.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 font-sans">
      <div className="w-full max-w-md">
        
        {/* BRANDING */}
        <div className="text-center mb-10">
          <div className="inline-block bg-gradient-to-tr from-cyan-500 to-emerald-500 p-4 rounded-[2rem] shadow-xl shadow-cyan-100 mb-6">
            <span className="text-4xl">🏥</span>
          </div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tighter">St. Luke Portal</h2>
          <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.3em] mt-2">Authorized Personnel Only</p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100 space-y-4">
          {error && (
            <div className="bg-red-50 text-red-500 p-4 rounded-2xl text-[10px] font-black uppercase tracking-widest text-center border border-red-100">
              {error}
            </div>
          )}

          <div className="space-y-1">
            <label className="ml-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Operator Identity</label>
            <input
              type="text"
              required
              autoComplete="username"
              className="w-full bg-slate-50 border-none p-5 rounded-2xl font-bold text-slate-700 outline-none focus:ring-4 ring-cyan-50 transition-all"
              placeholder="Username"
              value={formData.Username}
              onChange={(e) => setFormData({ ...formData, Username: e.target.value })}
            />
          </div>

          <div className="space-y-1">
            <label className="ml-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Security Key</label>
            <input
              type="password"
              required
              autoComplete="current-password"
              className="w-full bg-slate-50 border-none p-5 rounded-2xl font-bold text-slate-700 outline-none focus:ring-4 ring-cyan-50 transition-all"
              placeholder="••••••••"
              value={formData.Password}
              onChange={(e) => setFormData({ ...formData, Password: e.target.value })}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-slate-900 text-white p-5 rounded-2xl font-black uppercase text-xs tracking-[0.2em] shadow-lg shadow-slate-200 hover:bg-cyan-600 transition-all active:scale-[0.98] disabled:opacity-50 mt-4"
          >
            {loading ? "Authenticating..." : "Initialize Session"}
          </button>
        </form>

        <p className="text-center mt-8 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
          St. Luke Health Group • System V3.0
        </p>
      </div>
    </div>
  );
};

export default Login;