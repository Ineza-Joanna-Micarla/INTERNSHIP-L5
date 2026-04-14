import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [staff, setStaff] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [filter, setFilter] = useState({ dept: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      setLoading(true);
      try {
        const [staffRes, deptRes] = await Promise.all([
          axios.get('http://localhost:5000/api/staff'),
          axios.get('http://localhost:5000/api/department') 
        ]);
        setStaff(staffRes.data);
        setDepartments(deptRes.data);
      } catch (err) {
        console.error("Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };
    loadDashboardData();
  }, []);

  // --- ROBUST FILTER LOGIC ---
  const filteredStaff = filter.dept 
    ? staff.filter(s => {
        // We check against DepId first, then fallback to DepName just in case
        const matchId = String(s.DepId) === String(filter.dept);
        
        // Find the name of the department selected in the dropdown to compare names
        const selectedDeptObj = departments.find(d => String(d.DepId) === String(filter.dept));
        const matchName = selectedDeptObj && s.DepName && 
          s.DepName.trim().toLowerCase() === selectedDeptObj.DepName.trim().toLowerCase();

        return matchId || matchName;
      }) 
    : staff;

  const handleDelete = async (id, name) => {
    if (window.confirm(`Permanently remove ${name} from registry?`)) {
      try {
        await axios.delete(`http://localhost:5000/api/staff/${id}`);
        setStaff(staff.filter(s => s.EmployeeID !== id));
      } catch (err) {
        alert("Delete failed.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 lg:p-12 font-sans">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Simplified Header */}
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Personnel Registry</h1>
          <p className="text-slate-400 font-medium">St. Luke Medical Staff Management</p>
        </div>

        {/* Filter Section */}
        <div className="bg-white p-8 rounded-[35px] shadow-sm border border-slate-100">
          <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 ml-2">Filter Assignment</label>
          <div className="relative">
            <select 
              className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-slate-700 outline-none focus:ring-4 ring-cyan-100 transition-all font-black text-xs uppercase tracking-widest appearance-none cursor-pointer"
              value={filter.dept}
              onChange={(e) => setFilter({dept: e.target.value})}
            >
              <option value="">Full Registry View</option>
              {departments.map(d => (
                <option key={d.DepId} value={d.DepId}>{d.DepName}</option>
              ))}
            </select>
            <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none opacity-40 text-xs">▼</div>
          </div>
        </div>

        {/* Staff Table */}
        <div className="bg-white rounded-[45px] shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="px-10 py-6 text-slate-400 font-black text-[10px] uppercase tracking-[0.2em]">Medical Professional</th>
                  <th className="px-10 py-6 text-slate-400 font-black text-[10px] uppercase tracking-[0.2em]">Department</th>
                  <th className="px-10 py-6 text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredStaff.map((s) => (
                  <tr key={s.EmployeeID} className="group hover:bg-slate-50/50 transition-all">
                    <td className="px-10 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-cyan-500 flex items-center justify-center text-white font-black shadow-lg shadow-cyan-100 group-hover:rotate-6 transition-transform">
                          {s.FirstName ? s.FirstName[0] : '?'}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800 text-base">{s.FirstName} {s.LastName}</p>
                          <p className="text-[10px] text-slate-400 font-medium tracking-tight uppercase">{s.PostTitle}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      <span className="bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider">
                        {s.DepName || 'General'}
                      </span>
                    </td>
                    <td className="px-10 py-6 text-right">
                      <button 
                        onClick={() => handleDelete(s.EmployeeID, s.FirstName)}
                        className="text-slate-300 hover:text-red-500 transition-colors p-2"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredStaff.length === 0 && !loading && (
            <div className="py-20 text-center opacity-40">
              <p className="text-xs font-black uppercase tracking-widest text-slate-400">No records found for this department</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;