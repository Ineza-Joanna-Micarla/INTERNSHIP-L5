import React from 'react';

const Bill = ({ data }) => {

    if (!data) return (
        <div className="text-center p-10 border-2 border-dashed border-slate-800 rounded-3xl opacity-30">
            <p className="text-slate-500 font-black uppercase tracking-widest text-xs">No Data to Generate Bill</p>
        </div>
    );

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="bg-white text-black p-8 rounded-xl shadow-2xl max-w-sm mx-auto my-4 border-t-8 border-cyan-500 printable-receipt">
            {/* 1. HEADER */}
            <div className="text-center border-b pb-6 mb-6">
                <h2 className="text-3xl font-black uppercase tracking-tighter">Smart<span className="text-cyan-600">Park</span></h2>
                <p className="text-[10px] text-gray-500 uppercase font-bold">Premium Car Wash & Detailing</p>
                <p className="text-[9px] text-gray-400 uppercase">Rubavu, Western Province</p>

                <div className="mt-4 flex justify-between text-[10px] font-mono border-t border-dashed pt-2">
                    <p>REF: #{data.ServiceNumber || 'N/A'}</p>
                    <p>{new Date(data.PaymentDate || data.ServiceDate).toLocaleDateString()}</p>
                </div>
            </div>

            {/* 2. VEHICLE & SERVICE DETAILS */}
            <div className="space-y-4 text-sm">
                <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                    <span className="text-gray-500 uppercase text-[10px] font-bold">Plate Number</span>
                    <strong className="text-lg font-black">{data.PlateNumber}</strong>
                </div>

                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                    <span className="text-gray-500 uppercase text-[10px] font-bold">Service</span>
                    <strong className="uppercase">{data.PackageName}</strong>
                </div>

                <div className="py-2">
                    <span className="text-gray-400 uppercase text-[9px] font-bold">Description</span>
                    <p className="italic text-gray-600 text-xs leading-relaxed mt-1">
                        {data.PackageDescription || "Standard wash service"}
                    </p>
                </div>

                {/* 3. TOTALS */}
                <div className="border-t-2 border-double pt-4 mt-6">
                    <div className="flex justify-between font-black text-xl">
                        <span className="uppercase tracking-tighter">Total Paid</span>
                        <span className="text-cyan-700">
                            {parseFloat(data.AmountPaid || data.PackagePrice || 0).toLocaleString()} RWF
                        </span>
                    </div>
                    <p className="text-[9px] text-gray-400 text-right uppercase mt-1">Includes all applicable taxes</p>
                </div>
            </div>

            {/* 4. FOOTER & ACTION */}
            <div className="mt-10 text-center">
                <p className="text-[10px] font-bold text-gray-800 uppercase tracking-widest">
                    Thank you for choosing SmartPark
                </p>
                <p className="text-[8px] text-gray-400 mt-1 uppercase italic">Cleanliness is next to Godliness</p>
                
                {/* The "no-print" class ensures this button doesn't show up on the paper receipt */}
                <button 
                    onClick={handlePrint}
                    className="no-print w-full mt-8 bg-slate-900 text-white py-4 rounded-xl uppercase text-xs font-black hover:bg-cyan-600 transition-all shadow-lg"
                >
                    Print Physical Receipt
                </button>
            </div>

            {/* CSS to hide button during printing */}
            <style dangerouslySetInnerHTML={{__html: `
                @media print {
                    .no-print { display: none !important; }
                    body * { visibility: hidden; }
                    .printable-receipt, .printable-receipt * { visibility: visible; }
                    .printable-receipt { position: absolute; left: 0; top: 0; width: 100%; box-shadow: none; border: none; }
                }
            `}} />
        </div>
    );
};

export default Bill;