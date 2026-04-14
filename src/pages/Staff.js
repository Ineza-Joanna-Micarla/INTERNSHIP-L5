import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Staff = () => {
  const [staff, setStaff] = useState([]);
  const [posts, setPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  
  // Date Interval Filter States
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  
  const [editingStaff, setEditingStaff] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sync session credentials globally
  axios.defaults.withCredentials = true;

  // Refetch data whenever search dates change
  useEffect(() => {
    fetchStaff();
    fetchPosts();
  }, [startDate, endDate]);

  const fetchStaff = async () => {
    setLoading(true);
    try {
      // Sends date filters as query parameters to the backend
      const res = await axios.get('http://localhost:5000/api/staff', {
        params: { startDate, endDate }
      });
      setStaff(res.data);
    } catch (err) {
      console.error("Error fetching staff:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchPosts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/post');
      setPosts(res.data);
    } catch (err) {
      console.error("Error fetching posts:", err);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    
    // We send specific fields and ensure numeric types match backend expectations
    const cleanData = {
      FirstName: editingStaff.FirstName,
      LastName: editingStaff.LastName,
      Email: editingStaff.Email,
      PostID: parseInt(editingStaff.PostID),
      Salary: parseFloat(editingStaff.Salary)
    };

    try {
      const res = await axios.put(`http://localhost:5000/api/staff/${editingStaff.EmployeeID}`, cleanData);
      alert(res.data.message);
      setEditingStaff(null);
      fetchStaff(); 
    } catch (err) {
      alert("Update Failed: " + (err.response?.data?.error || "Server Error"));
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to remove ${name}?`)) {
      try {
        await axios.delete(`http://localhost:5000/api/staff/${id}`);
        fetchStaff();
      } catch (err) {
        alert("Delete failed: " + err.message);
      }
    }
  };

  // Client-side filtering for Search Bar (Name or Role)
  const filteredStaff = staff.filter(s => 
    `${s.FirstName} ${s.LastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (s.PostTitle && s.PostTitle.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="p-8 pt-24 space-y-8 font-sans bg-slate-50 min-h-screen">
      
      {/* --- HEADER & ADVANCED FILTERS --- */}
      <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 space-y-6">
        <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-6">
          <div>
            <h2 className="text-3xl font-black text-slate-800 tracking-tight">Staff Registry</h2>
            <p className="text-slate-400 font-medium text-sm">Filter by name, role, or hiring interval</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-4">
            <input 
              type="text" 
              placeholder="Search name or role..." 
              className="bg-slate-50 border border-slate-100 p-4 rounded-2xl w-full lg:w-72 outline-none focus:ring-4 ring-cyan-100 font-bold transition-all"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            
            <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-2 px-2">
                <label className="text-[9px] font-black uppercase text-slate-400">From</label>
                <input 
                  type="date" 
                  className="bg-transparent border-none text-xs font-bold outline-none"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div className="w-[1px] h-4 bg-slate-200"></div>
              <div className="flex items-center gap-2 px-2">
                <label className="text-[9px] font-black uppercase text-slate-400">To</label>
                <input 
                  type="date" 
                  className="bg-transparent border-none text-xs font-bold outline-none"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
              {(startDate || endDate) && (
                <button 
                  onClick={() => {setStartDate(""); setEndDate("");}}
                  className="px-3 text-red-500 hover:text-red-700 transition-colors"
                >
                  <span className="text-lg">×</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* --- STAFF TABLE --- */}
      <div className="bg-white rounded-[40px] shadow-xl overflow-hidden border border-slate-100">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-[11px] font-black uppercase tracking-widest text-slate-400">
            <tr>
              <th className="px-10 py-6">Professional</th>
              <th className="px-10 py-6">Job Role</th>
              <th className="px-10 py-6">Hire Date</th>
              <th className="px-10 py-6">Salary</th>
              <th className="px-10 py-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {loading ? (
              <tr><td colSpan="5" className="p-20 text-center font-bold text-slate-300">Syncing Registry...</td></tr>
            ) : filteredStaff.length === 0 ? (
              <tr><td colSpan="5" className="p-20 text-center font-bold text-slate-400">No staff found in this interval.</td></tr>
            ) : filteredStaff.map(s => (
              <tr key={s.EmployeeID} className="hover:bg-slate-50/50 transition-all group">
                <td className="px-10 py-6">
                  <p className="font-bold text-slate-800">{s.FirstName} {s.LastName}</p>
                  <p className="text-xs text-slate-400 font-medium">{s.Email}</p>
                </td>
                <td className="px-10 py-6">
                  <span className="bg-cyan-50 text-cyan-700 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider">
                    {s.PostTitle || 'Unassigned'}
                  </span>
                </td>
                <td className="px-10 py-6">
                  <p className="text-sm font-bold text-slate-500">
                    {/* Fixed: Use capitalized HireDate from Recruitment JOIN */}
                    {s.HireDate ? new Date(s.HireDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '---'}
                  </p>
                </td>
                <td className="px-10 py-6 font-mono text-sm font-bold text-emerald-600">
                  {/* Fixed: Use capitalized Salary from Recruitment JOIN */}
                  {s.Salary ? Number(s.Salary).toLocaleString() : '0'} RWF
                </td>
                <td className="px-10 py-6 text-right space-x-2">
                  <button onClick={() => setEditingStaff(s)} className="p-3 bg-slate-100 rounded-xl hover:bg-cyan-500 hover:text-white transition-all">✏️</button>
                  <button onClick={() => handleDelete(s.EmployeeID, s.FirstName)} className="p-3 bg-slate-100 rounded-xl hover:bg-red-500 hover:text-white transition-all">🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- EDIT MODAL --- */}
      {editingStaff && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-[100] p-4">
          <form onSubmit={handleUpdate} className="bg-white p-10 rounded-[40px] w-full max-w-md space-y-5 shadow-2xl">
            <h3 className="text-2xl font-black text-slate-800">Update Profile</h3>
            
            <div className="grid grid-cols-2 gap-4">
                <input required className="bg-slate-50 p-4 rounded-2xl font-bold" value={editingStaff.FirstName} onChange={e => setEditingStaff({...editingStaff, FirstName: e.target.value})} placeholder="First Name" />
                <input required className="bg-slate-50 p-4 rounded-2xl font-bold" value={editingStaff.LastName} onChange={e => setEditingStaff({...editingStaff, LastName: e.target.value})} placeholder="Last Name" />
            </div>

            <select 
              required 
              className="w-full bg-slate-50 p-4 rounded-2xl font-bold appearance-none"
              value={editingStaff.PostID}
              onChange={e => setEditingStaff({...editingStaff, PostID: e.target.value})}
            >
              {posts.map(p => <option key={p.PostID} value={p.PostID}>{p.PostTitle}</option>)}
            </select>

            <input 
              required 
              type="number" 
              className="w-full bg-slate-50 p-4 rounded-2xl font-bold text-emerald-600" 
              value={editingStaff.Salary || ""} 
              onChange={e => setEditingStaff({...editingStaff, Salary: e.target.value})} 
              placeholder="Salary" 
            />

            <div className="flex gap-4 pt-4">
              <button type="submit" className="flex-1 bg-slate-900 text-white py-4 rounded-2xl font-black uppercase text-xs tracking-widest">Save Changes</button>
              <button type="button" onClick={() => setEditingStaff(null)} className="flex-1 bg-slate-100 text-slate-400 py-4 rounded-2xl font-black uppercase text-xs tracking-widest">Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Staff;