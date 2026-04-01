import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Bill from '../components/Bill'; // Import Bill to allow reprinting

const Reports = () => {
  const [data, setData] = useState([]);
  const [selectedRecord, setSelectedRecord] = useState(null);

  // 1. Fetch only paid records from the backend
  useEffect(() => {
    axios.get('http://localhost:5000/api/reports/daily')
      .then(res => {
        setData(res.data);
      })
      .catch(err => console.error("Report Fetch Error:", err));
  }, []);

  // 2. Function to trigger the reprint preview
  const handleReprint = (record) => {
    setSelectedRecord(record);
    // Scroll to top or show modal logic could go here
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex justify-between items-center px-4">
        <div>
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter">
            Revenue <span className="text-cyan-500">Audit</span>
          </h2>
          <p className="text-slate-500 font-bold text-[10px] tracking-[0.4em] uppercase">Historical Payment Logs</p>
        </div>
        <button 
          onClick={() => window.print()} 
          className="bg-white text-black px-8 py-3 rounded-full font-black text-[10px] uppercase hover:bg-cyan-500 hover:text-white transition-all shadow-lg"
        >
          Print Full Page Report
        </button>
      </div>

      {/* REPRINT PREVIEW AREA (Shows only when a record is clicked) */}
      {selectedRecord && (
        <div className="bg-slate-900/50 p-6 rounded-[3rem] border-2 border-cyan-500/20 animate-in zoom-in-95">
           <div className="flex justify-between items-center mb-4 px-6">
              <span className="text-cyan-500 font-black uppercase text-xs tracking-widest">Receipt Reprint Preview</span>
              <button onClick={() => setSelectedRecord(null)} className="text-slate-500 hover:text-white text-xs font-black">CLOSE [X]</button>
           </div>
           <Bill data={selectedRecord} />
        </div>
      )}

      {/* DATA TABLE */}
      <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] overflow-hidden shadow-2xl">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-950 text-slate-500 text-[10px] font-black uppercase tracking-widest">
            <tr>
              <th className="p-6">Date</th>
              <th className="p-6">Plate Number</th>
              <th className="p-6">Service Package</th>
              <th className="p-6 text-green-500">Revenue</th>
              <th className="p-6 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="text-white text-sm">
            {data.length > 0 ? data.map((r, i) => (
              <tr key={i} className="border-t border-slate-800 hover:bg-slate-800/50 transition-colors">
                <td className="p-6 text-slate-500 font-mono text-xs">
                    {new Date(r.PaymentDate).toLocaleDateString()}
                </td>
                <td className="p-6 font-black text-cyan-400 uppercase tracking-tighter text-lg">
                    {r.PlateNumber}
                </td>
                <td className="p-6">
                    <div className="font-bold">{r.PackageName}</div>
                    <div className="text-[10px] text-slate-500 uppercase">{r.PackageDescription?.substring(0, 30)}...</div>
                </td>
                <td className="p-6">
                    <span className="text-green-400 font-black text-lg">{parseFloat(r.AmountPaid).toLocaleString()}</span>
                    <span className="text-[10px] text-slate-600 ml-1 font-bold">RWF</span>
                </td>
                <td className="p-6 text-right">
                  <button 
                    onClick={() => handleReprint(r)}
                    className="bg-slate-800 hover:bg-white hover:text-black text-slate-400 px-4 py-2 rounded-xl font-black text-[10px] uppercase transition-all"
                  >
                    Reprint Bill
                  </button>
                </td>
              </tr>
            )) : (
                <tr>
                    <td colSpan="5" className="p-20 text-center text-slate-700 font-black uppercase italic tracking-widest">
                        No payment records found
                    </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reports;