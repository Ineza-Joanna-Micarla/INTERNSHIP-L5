import React, { useState } from 'react';
import axios from 'axios';
import Bill from '../components/Bill';

const Payment = () => {
    const [plateSearch, setPlateSearch] = useState('');
    const [record, setRecord] = useState(null);
    const [amountPaid, setAmountPaid] = useState('');
    const [isPaid, setIsPaid] = useState(false);
    const [loading, setLoading] = useState(false);

    // Matches the Backend Port 5000
    const API_BASE = "http://localhost:5000/api";

    const handleSearch = async (e) => {
        if (e) e.preventDefault();
        if (!plateSearch) return;
        
        setLoading(true);
        setRecord(null);
        setIsPaid(false);

        try {
            // trim() and toUpperCase() ensure 'rae 123' matches 'RAE 123' in the DB
            const cleanPlate = plateSearch.trim().toUpperCase();
            const res = await axios.get(`${API_BASE}/services/search/${cleanPlate}`);

            if (res.data && res.data.ServiceNumber) {
                setRecord(res.data);
                // Pre-fill the price from the package but allow the cashier to edit if needed
                setAmountPaid(res.data.PackagePrice);
            } else {
                alert(`No active wash found for plate: ${cleanPlate}. \n\nEnsure the car was registered and assigned a wash first.`);
            }
        } catch (err) {
            console.error(err);
            alert("Connection Error: Is the server running on Port 5000?");
        } finally {
            setLoading(false);
        }
    };

    const processPayment = async () => {
        if (!amountPaid || amountPaid <= 0) return alert("Please enter a valid amount");

        try {
            // This updates 'AmountPaid' and 'PaymentDate' in your database
            await axios.put(`${API_BASE}/services/pay/${record.ServiceNumber}`, {
                AmountPaid: amountPaid
            });
            
            setIsPaid(true);
            alert("Payment Successful! Record moved to Reports.");
        } catch (err) {
            console.error(err);
            alert("Failed to process payment.");
        }
    };

    return (
        <div className="p-4 space-y-8 animate-in fade-in duration-500">
            <div className="border-l-4 border-green-500 pl-4">
                <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">
                    Cashier <span className="text-green-500">Terminal</span>
                </h2>
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.3em]">Validate & Collect Payment</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* LEFT COLUMN: SEARCH & INPUT */}
                <div className="space-y-6">
                    <div className="bg-slate-900 p-8 rounded-[2.5rem] border border-slate-800 shadow-2xl">
                        <form onSubmit={handleSearch} className="space-y-4">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block ml-2">Identify Vehicle</label>
                            <div className="flex gap-3">
                                <input 
                                    type="text" 
                                    placeholder="ENTER PLATE NUMBER..." 
                                    className="flex-1 bg-white text-black p-5 rounded-2xl font-black uppercase text-xl outline-none focus:ring-4 ring-green-500/20"
                                    value={plateSearch}
                                    onChange={(e) => setPlateSearch(e.target.value)}
                                />
                                <button 
                                    type="submit" 
                                    className="bg-green-600 hover:bg-green-500 text-white px-8 rounded-2xl font-black uppercase transition-all shadow-lg shadow-green-900/20"
                                >
                                    {loading ? '...' : 'FIND'}
                                </button>
                            </div>
                        </form>
                    </div>

                    {record && (
                        <div className="bg-slate-900 p-8 rounded-[2.5rem] border border-slate-800 space-y-6 animate-in slide-in-from-bottom-4">
                            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                                <div className="space-y-1">
                                    <span className="block text-[10px] font-black text-slate-500 uppercase">Vehicle</span>
                                    <span className="text-white font-black text-2xl uppercase tracking-tighter">{record.PlateNumber}</span>
                                </div>
                                <div className="text-right space-y-1">
                                    <span className="block text-[10px] font-black text-slate-500 uppercase">Selected Service</span>
                                    <span className="text-green-500 font-black uppercase">{record.PackageName}</span>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Total Amount (RWF)</label>
                                <input 
                                    type="number" 
                                    className="w-full bg-slate-950 text-green-400 p-6 rounded-3xl text-4xl font-black text-center border border-slate-800 outline-none"
                                    value={amountPaid}
                                    onChange={(e) => setAmountPaid(e.target.value)}
                                    disabled={isPaid}
                                />
                            </div>

                            <button 
                                onClick={processPayment}
                                disabled={isPaid}
                                className={`w-full py-6 rounded-3xl font-black uppercase tracking-widest transition-all ${
                                    isPaid 
                                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                                    : 'bg-green-600 hover:bg-green-500 text-white shadow-xl shadow-green-900/20'
                                }`}
                            >
                                {isPaid ? "Payment Verified" : "Confirm & Save Sale"}
                            </button>
                        </div>
                    )}
                </div>

                {/* RIGHT COLUMN: LIVE RECEIPT PREVIEW */}
                <div className="bg-slate-950/50 border-2 border-dashed border-slate-800 rounded-[3rem] p-8 flex flex-col items-center justify-center min-h-[400px]">
                    {record ? (
                        <div className="w-full animate-in zoom-in-95">
                            <Bill data={{...record, AmountPaid: amountPaid}} />
                            <p className="text-center text-[10px] text-slate-600 font-bold uppercase mt-6 tracking-widest italic">
                                Previewing Receipt for #{record.ServiceNumber}
                            </p>
                        </div>
                    ) : (
                        <div className="text-center space-y-4 opacity-20">
                            <div className="text-6xl text-slate-600">💳</div>
                            <p className="text-slate-500 font-black uppercase tracking-[0.3em] text-xs">Awaiting Plate Search</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Payment;