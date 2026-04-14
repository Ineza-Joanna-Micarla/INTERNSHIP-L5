import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    EmployeeID: '',
    Username: '',
    Password: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Ensure cookies are handled for the session
  axios.defaults.withCredentials = true;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5000/api/register', formData);
      alert("✨ " + res.data.message);
      // After creating a user, you might want to see the staff list
      navigate('/staff');
    } catch (err) {
      alert("❌ Error: " + (err.response?.data?.error || "Could not create user"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8 pt-32 flex justify-center font-sans">
      <div className="max-w-md w-full">
        
        {/* --- Header Area --- */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black text-slate-800 tracking-tight">Add System User</h2>
          <p className="text-[10px] font-black text-cyan-600 uppercase tracking-[0.3em] mt-3">
            Identity & Access Management
          </p>
        </div>

        {/* --- Registration Form --- */}
        <form 
          onSubmit={handleSubmit} 
          className="bg-white/70 backdrop-blur-xl border border-white p-10 rounded-[50px] shadow-2xl shadow-slate-200/50 space-y-6"
        >
          <div className="space-y-2">
            <label className="text-[9px] font-black text-slate-400 uppercase ml-4">Staff Linkage</label>
            <input 
              type="number" 
              placeholder="Enter Employee ID" 
              required 
              className="w-full p-5 bg-slate-50 rounded-2xl outline-none focus:ring-4 ring-cyan-100 transition-all font-bold text-sm"
              value={formData.EmployeeID}
              onChange={(e) => setFormData({...formData, EmployeeID: e.target.value})}
            />
            <p className="text-[8px] text-slate-400 ml-4 italic">* User must already exist in the Staff Registry</p>
          </div>

          <div className="space-y-2">
            <label className="text-[9px] font-black text-slate-400 uppercase ml-4">System Username</label>
            <input 
              type="text" 
              placeholder="e.g., joanna.ineza" 
              required 
              className="w-full p-5 bg-slate-50 rounded-2xl outline-none focus:ring-4 ring-cyan-100 transition-all font-bold text-sm"
              value={formData.Username}
              onChange={(e) => setFormData({...formData, Username: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-[9px] font-black text-slate-400 uppercase ml-4">Security Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              required 
              className="w-full p-5 bg-slate-50 rounded-2xl outline-none focus:ring-4 ring-cyan-100 transition-all font-bold text-sm"
              value={formData.Password}
              onChange={(e) => setFormData({...formData, Password: e.target.value})}
            />
          </div>

          <div className="pt-4">
            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-5 bg-slate-900 text-white rounded-3xl font-black uppercase tracking-[0.2em] text-[10px] shadow-xl hover:bg-cyan-600 hover:-translate-y-1 active:scale-95 transition-all disabled:opacity-50"
            >
              {loading ? 'Authorizing DB Write...' : 'Confirm User Creation'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;