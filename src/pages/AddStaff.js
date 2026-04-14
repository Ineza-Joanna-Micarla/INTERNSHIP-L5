import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddStaff = () => {
  const navigate = useNavigate();
  const [departments, setDepartments] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Initial state includes HireDate and Salary for the recruitment table
  const [formData, setFormData] = useState({
    FirstName: '', LastName: '', Gender: 'Male', DOB: '', 
    Email: '', Phone: '', Address: '', PostID: '', 
    HireDate: new Date().toISOString().split('T')[0], // Defaults to today
    Salary: ''
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [deptRes, postRes] = await Promise.all([
          axios.get('http://localhost:5000/api/department'),
          axios.get('http://localhost:5000/api/post')
        ]);
        
        setDepartments(Array.isArray(deptRes.data) ? deptRes.data : []);
        setPosts(Array.isArray(postRes.data) ? postRes.data : []);
      } catch (err) {
        console.error("Initialization error:", err);
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.PostID) {
      alert("Please select a Job Designation.");
      return;
    }

    setLoading(true);
    try {
      // Sends full formData to the backend to populate both staff and recruitment tables
      const res = await axios.post('http://localhost:5000/api/staff', formData);
      alert(res.data.message || "Healthcare Professional Registered! ✨🩺");
      navigate('/staff'); 
    } catch (err) {
      console.error(err);
      alert("Registration failed. Check server and database connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8 pt-32 lg:pt-24 font-sans selection:bg-cyan-100">
      <div className="max-w-5xl mx-auto">
        
        {/* --- PAGE HEADER --- */}
        <div className="flex justify-between items-end mb-10 border-b border-slate-200 pb-8">
          <div>
            <h2 className="text-4xl font-black text-slate-800 tracking-tight">Onboard Personnel</h2>
            <p className="text-[10px] font-black text-cyan-600 uppercase tracking-[0.4em] mt-2">St. Luke Human Resources Portal</p>
          </div>
          <div className="hidden md:flex items-center gap-3 bg-white px-5 py-2.5 rounded-2xl border border-slate-100 shadow-sm">
             <div className={`w-2 h-2 rounded-full ${posts.length > 0 ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`}></div>
             <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                {posts.length > 0 ? "Registry Sync Active" : "Syncing Positions..."}
             </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-10 pb-20">
          
          {/* --- LEFT COLUMN: PERSONAL IDENTITY --- */}
          <div className="bg-white/70 backdrop-blur-xl border border-white p-10 rounded-[50px] shadow-2xl shadow-slate-200/50 space-y-8">
            <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] flex items-center gap-4">
              <span className="w-10 h-[1px] bg-slate-100"></span> Identity Profile
            </h3>
            
            <div className="grid grid-cols-2 gap-5">
              <div className="space-y-1">
                <label className="text-[9px] font-black text-slate-400 uppercase ml-2">Given Name</label>
                <input name="FirstName" type="text" placeholder="First Name" required className="w-full p-4 bg-slate-50 rounded-2xl outline-none focus:ring-4 ring-cyan-100 transition-all font-bold text-sm" onChange={handleChange} />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-black text-slate-400 uppercase ml-2">Family Name</label>
                <input name="LastName" type="text" placeholder="Last Name" required className="w-full p-4 bg-slate-50 rounded-2xl outline-none focus:ring-4 ring-cyan-100 transition-all font-bold text-sm" onChange={handleChange} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="space-y-1">
                <label className="text-[9px] font-black text-slate-400 uppercase ml-2">Gender</label>
                <select name="Gender" className="w-full p-4 bg-slate-50 rounded-2xl outline-none font-bold text-sm cursor-pointer" onChange={handleChange}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-black text-slate-400 uppercase ml-2">Birth Date</label>
                <input name="DOB" type="date" required className="w-full p-4 bg-slate-50 rounded-2xl outline-none font-bold text-sm" onChange={handleChange} />
              </div>
            </div>

            <input name="Email" type="email" placeholder="Professional Email Address" required className="w-full p-4 bg-slate-50 rounded-2xl outline-none focus:ring-4 ring-cyan-100 transition-all font-bold text-sm" onChange={handleChange} />
            <input name="Phone" type="text" placeholder="Primary Contact Number" required className="w-full p-4 bg-slate-50 rounded-2xl outline-none focus:ring-4 ring-cyan-100 transition-all font-bold text-sm" onChange={handleChange} />
          </div>

          {/* --- RIGHT COLUMN: CONTRACT & ASSIGNMENT --- */}
          <div className="bg-white/70 backdrop-blur-xl border border-white p-10 rounded-[50px] shadow-2xl shadow-slate-200/50 space-y-8 flex flex-col">
            <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] flex items-center gap-4">
              <span className="w-10 h-[1px] bg-slate-100"></span> Employment Details
            </h3>

            <div className="space-y-2">
              <label className="text-[9px] font-black text-slate-400 uppercase ml-2">Job Designation</label>
              <div className="relative">
                <select 
                  name="PostID" 
                  required 
                  value={formData.PostID}
                  className="w-full p-5 bg-slate-50 border-2 border-slate-50 rounded-2xl outline-none focus:border-cyan-400 transition-all font-black text-slate-700 text-xs uppercase tracking-widest appearance-none cursor-pointer shadow-inner"
                  onChange={handleChange}
                >
                  <option value="">Select Position...</option>
                  {posts.map(post => {
                    const pDeptId = post.DepId || post.DepID;
                    const dept = departments.find(d => (d.DepId || d.DepID) === pDeptId);
                    return (
                      <option key={post.PostID} value={post.PostID}>
                        {post.PostTitle} {dept ? `— ${dept.DepName}` : ''}
                      </option>
                    );
                  })}
                </select>
                <span className="absolute right-5 top-1/2 -translate-y-1/2 opacity-30 pointer-events-none text-xs">▼</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-[9px] font-black text-slate-400 uppercase ml-2">Hiring Date</label>
                <input name="HireDate" type="date" value={formData.HireDate} required className="w-full p-4 bg-slate-50 rounded-2xl outline-none font-bold text-sm" onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-black text-slate-400 uppercase ml-2">Salary (RWF)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-500 font-black">💰</span>
                  <input name="Salary" type="number" placeholder="Salary" required className="w-full p-4 pl-10 bg-slate-50 rounded-2xl outline-none focus:ring-4 ring-emerald-100 transition-all font-bold text-sm text-emerald-600" onChange={handleChange} />
                </div>
              </div>
            </div>

            <textarea name="Address" placeholder="Current Residential Address" required className="w-full p-5 bg-slate-50 rounded-[35px] outline-none h-32 font-medium text-sm resize-none shadow-inner" onChange={handleChange}></textarea>
            
            <div className="pt-6 mt-auto">
              <button 
                type="submit" 
                disabled={loading}
                className="w-full py-6 bg-gradient-to-r from-cyan-600 to-emerald-600 text-white rounded-[30px] font-black uppercase tracking-[0.3em] text-[10px] shadow-xl shadow-cyan-200 hover:-translate-y-1 active:scale-95 transition-all disabled:opacity-50"
              >
                {loading ? 'Processing Registry...' : 'Authorize Registration ✅'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStaff;