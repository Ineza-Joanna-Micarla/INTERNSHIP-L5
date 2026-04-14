import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Departments = () => {
    const [departments, setDepartments] = useState([]);
    const [depName, setDepName] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // --- FETCH DEPARTMENTS ---
    const fetchDepartments = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/department');
            setDepartments(res.data);
        } catch (err) {
            console.error("Fetch error:", err);
            setError("Could not load departments from server.");
        }
    };

    useEffect(() => {
        fetchDepartments();
    }, []);

    // --- SAVE / UPDATE LOGIC ---
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            if (editingId) {
                // UPDATE: Uses DepId from the database schema
                await axios.put(`http://localhost:5000/api/department/${editingId}`, { DepName: depName });
            } else {
                // CREATE: Adds a new department name
                await axios.post('http://localhost:5000/api/department', { DepName: depName });
            }
            setDepName('');
            setEditingId(null);
            fetchDepartments();
        } catch (err) {
            setError("Failed to save department. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // --- ACTION HANDLERS ---
    const handleEdit = (dept) => {
        setDepName(dept.DepName); // Matches schema
        setEditingId(dept.DepId); // Matches schema
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id, name) => {
        if (window.confirm(`Are you sure you want to delete the "${name}" department?`)) {
            try {
                await axios.delete(`http://localhost:5000/api/department/${id}`);
                fetchDepartments();
            } catch (err) {
                // This usually triggers if Foreign Key constraints exist
                alert("Cannot delete: This department is currently linked to staff or posts.");
            }
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 p-6 lg:p-12 font-sans selection:bg-cyan-100">
            <div className="max-w-4xl mx-auto space-y-10">
                
                {/* --- HEADER --- */}
                <div className="flex flex-col gap-2">
                    <p className="text-cyan-600 text-[10px] font-black uppercase tracking-[0.3em]">Hospital Infrastructure</p>
                    <h1 className="text-4xl font-black text-slate-800 tracking-tight">Department Management</h1>
                </div>

                {/* --- INPUT FORM --- */}
                <div className="bg-white p-8 rounded-[40px] shadow-sm border border-white">
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl text-xs font-bold uppercase tracking-widest border border-red-100">
                            ⚠️ {error}
                        </div>
                    )}
                    
                    <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
                        <div className="flex-1 space-y-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">
                                {editingId ? "Modify Department Name" : "Register New Department"}
                            </label>
                            <input 
                                type="text"
                                value={depName}
                                onChange={(e) => setDepName(e.target.value)}
                                placeholder="e.g., Radiology"
                                className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-slate-700 outline-none focus:ring-4 ring-cyan-100 transition-all font-bold placeholder:text-slate-300"
                                required
                            />
                        </div>
                        <div className="flex gap-2 w-full md:w-auto">
                            <button 
                                type="submit"
                                disabled={loading}
                                className={`flex-1 md:flex-none px-10 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest text-white transition-all shadow-lg active:scale-95 ${editingId ? 'bg-amber-500 hover:bg-amber-600' : 'bg-slate-900 hover:bg-cyan-600'}`}
                            >
                                {loading ? '...' : editingId ? 'Update' : 'Add Unit'}
                            </button>
                            {editingId && (
                                <button 
                                    type="button" 
                                    onClick={() => {setEditingId(null); setDepName('');}}
                                    className="px-6 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest text-slate-400 hover:bg-slate-100 transition-all"
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* --- DATA LIST --- */}
                <div className="bg-white rounded-[45px] shadow-2xl shadow-slate-200/60 overflow-hidden border border-white">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-slate-100">
                                <th className="px-10 py-8 text-slate-400 font-black text-[10px] uppercase tracking-widest">System ID</th>
                                <th className="px-10 py-8 text-slate-400 font-black text-[10px] uppercase tracking-widest">Department Designation</th>
                                <th className="px-10 py-8 text-slate-400 font-black text-[10px] uppercase tracking-widest text-right">Security</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {departments.map((d) => (
                                <tr key={d.DepId} className="group hover:bg-slate-50/50 transition-all duration-300">
                                    <td className="px-10 py-8 font-black text-cyan-600 text-sm">#{d.DepId}</td>
                                    <td className="px-10 py-8 font-black text-slate-800 text-lg tracking-tight uppercase">
                                        {d.DepName}
                                    </td>
                                    <td className="px-10 py-8 text-right space-x-3">
                                        <button 
                                            onClick={() => handleEdit(d)}
                                            className="p-4 rounded-xl bg-white border border-slate-100 text-slate-400 opacity-0 group-hover:opacity-100 hover:text-cyan-600 hover:border-cyan-100 hover:bg-cyan-50 transition-all transform active:scale-90 shadow-sm"
                                            title="Edit Department"
                                        >
                                            ✏️
                                        </button>
                                        <button 
                                            onClick={() => handleDelete(d.DepId, d.DepName)}
                                            className="p-4 rounded-xl bg-white border border-slate-100 text-red-300 opacity-0 group-hover:opacity-100 hover:text-red-600 hover:border-red-100 hover:bg-red-50 transition-all transform active:scale-90 shadow-sm"
                                            title="Delete Department"
                                        >
                                            🗑️
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {departments.length === 0 && (
                        <div className="py-24 text-center">
                            <p className="text-slate-300 font-black text-[10px] uppercase tracking-[0.4em]">No Departments Registered</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Departments;