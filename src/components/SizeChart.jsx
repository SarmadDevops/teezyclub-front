import React, { useState } from 'react';
import { Ruler, Info } from 'lucide-react';

const SizeChart = () => {
  const [unit, setUnit] = useState('inches'); // 'inches' or 'cm'

  const sizes = [
    { s: "S", c: "34-36", w: "28-30", h: "35-37" },
    { s: "M", c: "38-40", w: "32-34", h: "39-41" },
    { s: "L", c: "42-44", w: "36-38", h: "43-45" },
    { s: "XL", c: "46-48", w: "40-42", h: "47-49" },
  ];

  return (
    <div className="min-h-screen bg-white py-16 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="text-left">
            <span className="text-blue-600 font-bold uppercase tracking-widest text-xs mb-2 block">Fit Guide</span>
            <h1 className="text-4xl font-bold text-slate-800 tracking-tight">Size <span className="font-bold italic">Guide</span></h1>
            <p className="text-slate-500 mt-2 font-normal">Find the perfect fit for your performance gear.</p>
          </div>

          {/* Unit Switcher */}
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button 
              onClick={() => setUnit('inches')}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${unit === 'inches' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Inches
            </button>
            <button 
              onClick={() => setUnit('cm')}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${unit === 'cm' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              CM
            </button>
          </div>
        </div>

        {/* Table Container */}
        <div className="overflow-x-auto border border-slate-100 rounded-3xl shadow-sm bg-slate-50/50">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white border-b border-slate-100">
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">Standard Size</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">Chest</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">Waist</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">Hips</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sizes.map((row, idx) => (
                <tr key={idx} className="hover:bg-blue-50/30 transition-colors group">
                  <td className="px-8 py-5 font-semibold text-slate-800">{row.s}</td>
                  <td className="px-8 py-5 text-slate-600 font-normal">{unit === 'inches' ? row.c : Math.round(parseInt(row.c) * 2.54) + ' cm'}</td>
                  <td className="px-8 py-5 text-slate-600 font-normal">{unit === 'inches' ? row.w : Math.round(parseInt(row.w) * 2.54) + ' cm'}</td>
                  <td className="px-8 py-5 text-slate-600 font-normal">{unit === 'inches' ? row.h : Math.round(parseInt(row.h) * 2.54) + ' cm'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Measurement Tips Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
            <Ruler className="absolute -right-6 -bottom-6 w-32 h-32 text-white/5 -rotate-12" />
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Info size={20} className="text-blue-400" /> Professional Measurement Tips
            </h3>
            <ul className="space-y-4 text-slate-300 text-sm font-normal">
              <li>
                <strong className="text-white font-medium">Chest:</strong> Measure around the fullest part of your chest, keeping the tape horizontal.
              </li>
              <li>
                <strong className="text-white font-medium">Waist:</strong> Measure around the narrowest part of your waist where the body bends side to side.
              </li>
              <li>
                <strong className="text-white font-medium">Hips:</strong> Measure around the fullest part of your hips with your feet together.
              </li>
            </ul>
          </div>

          <div className="border border-dashed border-slate-300 rounded-3xl p-8 flex flex-col justify-center text-center">
             <p className="text-slate-500 italic text-sm mb-4">
               "Between two sizes? For a tighter fit, go one size down. For a loose, comfortable fit, go one size up."
             </p>
             <div className="h-px bg-slate-200 w-16 mx-auto mb-4"></div>
             <p className="text-xs font-bold text-slate-400 uppercase tracking-widest underline cursor-pointer hover:text-blue-600">Download PDF Size Guide</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SizeChart;