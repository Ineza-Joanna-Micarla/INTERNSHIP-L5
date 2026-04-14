import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Post = () => {
    const [posts, setPosts] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [formData, setFormData] = useState({ PostTitle: '', DepId: '' });
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchData = async () => {
        try {
            const [postRes, deptRes] = await Promise.all([
                axios.get('http://localhost:5000/api/post'),
                axios.get('http://localhost:5000/api/department')
            ]);
            setPosts(postRes.data);
            setDepartments(deptRes.data);
        } catch (err) {
            console.error("Fetch Error:", err);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (editingId) {
                await axios.put(`http://localhost:5000/api/post/${editingId}`, formData);
            } else {
                await axios.post('http://localhost:5000/api/post', formData);
            }
            setFormData({ PostTitle: '', DepId: '' });
            setEditingId(null);
            fetchData();
        } catch (err) {
            alert("System Error: Ensure the server is running and the database is connected.");
        } finally {
            setLoading(false);
        }
    };

    // FIX: Using p.PostID to match server data
    const handleEdit = (p) => {
        setFormData({ PostTitle: p.PostTitle, DepId: p.DepId });
        setEditingId(p.PostID); 
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (window.confirm("Permanently delete this job designation?")) {
            try {
                await axios.delete(`http://localhost:5000/api/post/${id}`);
                fetchData();
            } catch (err) {
                alert("Restricted: This designation is currently assigned to active staff members.");
            }
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-10">
            
            {/* Header */}
            <div className="flex flex-col gap-2">
                <p className="text-cyan-600 text-[10px] font-black uppercase tracking-[0.3em]">Hospital Infrastructure</p>
                <h1 className="text-4xl font-black text-slate-800 tracking-tight">Job Designations</h1>
            </div>

            {/* Form Card */}
            <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100">
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                    <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Job Title</label>
                        <input 
                            type="text"
                            value={formData.PostTitle}
                            onChange={(e) => setFormData({...formData, PostTitle: e.target.value})}
                            placeholder="e.g. Senior Surgeon"
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-slate-700 outline-none focus:ring-4 ring-cyan-100 transition-all font-bold"
                            required
                        />
                    </div>

                    <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Department Assignment</label>
                        <select 
                            value={formData.DepId}
                            onChange={(e) => setFormData({...formData, DepId: e.target.value})}
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-slate-700 outline-none focus:ring-4 ring-cyan-100 transition-all font-bold appearance-none"
                            required
                        >
                            <option value="">Select Department</option>
                            {departments.map(d => (
                                <option key={d.DepId} value={d.DepId}>{d.DepName}</option>
                            ))}
                        </select>
                    </div>

                    <div className="flex gap-2">
                        <button 
                            type="submit"
                            disabled={loading}
                            className={`flex-1 px-8 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest text-white transition-all shadow-lg active:scale-95 ${editingId ? 'bg-amber-500' : 'bg-slate-900 hover:bg-cyan-600'}`}
                        >
                            {loading ? 'Processing...' : editingId ? 'Update Designation' : 'Create Role'}
                        </button>
                        {editingId && (
                            <button 
                                type="button" 
                                onClick={() => {setEditingId(null); setFormData({ PostTitle: '', DepId: '' });}}
                                className="px-6 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest text-slate-400 hover:bg-slate-100"
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* Data Grid */}
            <div className="bg-white rounded-[45px] shadow-2xl shadow-slate-200/60 overflow-hidden border border-slate-100">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-slate-50/50 border-b border-slate-100">
                            <th className="px-10 py-8 text-slate-400 font-black text-[10px] uppercase tracking-widest">ID</th>
                            <th className="px-10 py-8 text-slate-400 font-black text-[10px] uppercase tracking-widest">Job Designation</th>
                            <th className="px-10 py-8 text-slate-400 font-black text-[10px] uppercase tracking-widest">Unit</th>
                            <th className="px-10 py-8 text-slate-400 font-black text-[10px] uppercase tracking-widest text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {posts.map((p) => (
                            <tr key={p.PostID} className="group hover:bg-slate-50/50 transition-all duration-300">
                                <td className="px-10 py-8 font-black text-cyan-600 text-sm">#{p.PostID}</td>
                                <td className="px-10 py-8">
                                    <p className="font-black text-slate-800 text-lg tracking-tight uppercase">{p.PostTitle}</p>
                                </td>
                                <td className="px-10 py-8">
                                    <span className="bg-cyan-50 text-cyan-700 px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest border border-cyan-100/50">
                                        {p.DepName || 'Unassigned'}
                                    </span>
                                </td>
                                <td className="px-10 py-8 text-right space-x-3">
                                    <button onClick={() => handleEdit(p)} className="p-4 rounded-xl bg-slate-50 text-slate-400 hover:text-cyan-600 transition-all transform active:scale-90">✏️</button>
                                    <button onClick={() => handleDelete(p.PostID)} className="p-4 rounded-xl bg-slate-50 text-slate-400 hover:text-red-600 transition-all transform active:scale-90">🗑️</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Post;