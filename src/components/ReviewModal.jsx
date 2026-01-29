import { useState } from "react";
import { FaStar, FaTimes, FaCamera } from "react-icons/fa";

export default function ReviewModal({ isOpen, onClose, product }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [recommend, setRecommend] = useState(null); // 'yes' or 'no'
  const [quality, setQuality] = useState(0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 backdrop-blur-[2px] p-4 transition-all">
      {/* Modal Container */}
      <div className="bg-white w-full max-w-[550px] flex flex-col shadow-[0_20px_50px_rgba(0,0,0,0.3)] animate-in fade-in zoom-in duration-300 overflow-hidden" style={{ maxHeight: '92vh' }}>
        
        {/* Sticky Header */}
        <div className="px-6 py-4 flex justify-between items-center border-b border-gray-100 sticky top-0 bg-white z-20">
          <div className="flex items-center gap-2">
            <img src="/teezyclublogo.webp" alt="Teezy Club" className="h-5 md:h-6" />
            <span className="h-4 w-[1px] bg-gray-300 mx-2"></span>
            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400">Write Review</span>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors group">
            <FaTimes size={18} className="text-gray-400 group-hover:text-black" />
          </button>
        </div>

        {/* Scrollable Form */}
        <div className="overflow-y-auto p-6 md:p-8 space-y-8 custom-scrollbar">
          
          {/* Product Info Section */}
          <div className="flex items-start gap-4 pb-6 border-b border-dashed border-gray-100">
            <div className="w-16 h-16 bg-gray-50 border border-gray-100 flex-shrink-0">
                <img src={product.image} alt="" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col">
              <h2 className="text-[15px] font-bold uppercase tracking-tight leading-tight">{product.name}</h2>
              <p className="text-[10px] text-gray-400 mt-1 uppercase font-semibold italic">Verifying Purchase...</p>
            </div>
          </div>

          {/* Star Rating Section */}
          <div className="space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-widest text-center">Overall Rating *</p>
            <div className="flex justify-center gap-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHover(star)}
                  onMouseLeave={() => setHover(0)}
                  onClick={() => setRating(star)}
                >
                  <FaStar 
                    size={32} 
                    className={`transition-all duration-200 transform ${
                      star <= (hover || rating) ? "text-black scale-110" : "text-gray-100"
                    }`} 
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Feedback Textarea */}
          <div className="space-y-2">
            <label className="text-[11px] font-bold uppercase tracking-widest">Review Details</label>
            <textarea 
              placeholder="How was the fit? What did you like or dislike?" 
              className="w-full border border-gray-200 p-4 text-[13px] h-32 focus:border-black outline-none transition-all placeholder:text-gray-300 resize-none bg-gray-50/30 focus:bg-white" 
            />
            <div className="flex justify-between items-center">
              <span className="text-[9px] text-gray-400 font-bold uppercase">Min 10 characters</span>
              <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tighter">0 / 500</p>
            </div>
          </div>

          {/* Enhanced Upload Section */}
          <div className="group relative border-2 border-dashed border-gray-200 p-10 text-center bg-gray-50/50 cursor-pointer hover:border-black hover:bg-white transition-all">
            <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" multiple />
            <FaCamera size={24} className="mx-auto mb-3 text-gray-300 group-hover:text-black transition-colors" />
            <p className="text-[11px] font-bold uppercase tracking-tight">Add Photos or Video</p>
            <p className="text-[9px] text-gray-400 mt-1 uppercase">Drop files here or click to browse</p>
          </div>

          {/* Recommend Toggle */}
          <div className="space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-widest">Would You Recommend This? *</p>
            <div className="flex gap-3">
              <button 
                onClick={() => setRecommend('yes')}
                className={`flex-1 py-3 border text-[11px] font-bold uppercase transition-all tracking-widest ${recommend === 'yes' ? 'bg-black text-white border-black' : 'border-gray-200 hover:border-black'}`}
              >
                Yes, Absolutely
              </button>
              <button 
                onClick={() => setRecommend('no')}
                className={`flex-1 py-3 border text-[11px] font-bold uppercase transition-all tracking-widest ${recommend === 'no' ? 'bg-black text-white border-black' : 'border-gray-200 hover:border-black'}`}
              >
                No
              </button>
            </div>
          </div>

          {/* Quality Grid */}
          <div className="space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-widest">Build Quality *</p>
            <div className="grid grid-cols-5 border border-gray-200 text-[12px] overflow-hidden">
              {[1, 2, 3, 4, 5].map(n => (
                <button 
                  key={n} 
                  onClick={() => setQuality(n)}
                  className={`py-3 border-r last:border-0 transition-all font-bold ${quality === n ? "bg-black text-white" : "hover:bg-gray-50"}`}
                >
                  {n}
                </button>
              ))}
            </div>
            <div className="flex justify-between text-[10px] text-gray-400 uppercase font-black">
              <span>Poor</span>
              <span>Excellent</span>
            </div>
          </div>

          {/* Personal Information */}
          <div className="space-y-4 pt-4 border-t border-gray-100">
            <p className="text-[11px] font-bold uppercase tracking-widest">Your Identity</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <input type="text" placeholder="First Name" className="w-full border-b border-gray-200 p-3 text-[13px] outline-none focus:border-black transition-colors" />
              </div>
              <div className="space-y-1">
                <input type="text" placeholder="Last Name" className="w-full border-b border-gray-200 p-3 text-[13px] outline-none focus:border-black transition-colors" />
              </div>
            </div>
            <input type="email" placeholder="Email Address (Will stay private)" className="w-full border-b border-gray-200 p-3 text-[13px] outline-none focus:border-black transition-colors" />
          </div>
        </div>

        {/* Action Button - Sticky Bottom */}
        <div className="p-6 border-t border-gray-100 bg-white">
          <button className="w-full bg-black text-white py-5 text-[12px] font-bold uppercase tracking-[0.3em] hover:bg-zinc-800 transition-all active:scale-[0.98] shadow-xl shadow-black/10">
            Post Review
          </button>
          <p className="text-[9px] text-gray-400 text-center mt-4 tracking-tighter uppercase font-bold">
            By submitting, you agree to <span className="underline cursor-pointer text-black">Terms of Service</span>
          </p>
        </div>
      </div>
    </div>
  );
}