import { useState, useEffect } from "react";
import { FaStar, FaTimes, FaCamera, FaUserCircle } from "react-icons/fa"; // Added UserIcon
import axios from "axios";

export default function ReviewModal({ isOpen, onClose, product }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [recommend, setRecommend] = useState(null); // 'yes' or 'no'
  const [quality, setQuality] = useState(0);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [reviews, setReviews] = useState([]);

  // Scroll lock
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";

    if (!isOpen) setReviews([]);
  }, [isOpen]);

  // Fetch reviews safely
  useEffect(() => {
    if (!isOpen || !product?._id) return;

    const fetchReviews = async () => {
      try {
        const { data } = await axios.get(
          `https://teezy-club-backend.vercel.app/api/reviews/${product._id}`
        );
        setReviews(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchReviews();
  }, [isOpen, product]);

  // const handleSubmit = async () => {
  //   if (!rating || !recommend || !quality || comment.length < 10 || !firstName || !lastName || !email) {
  //     return alert("Please complete all required fields!");
  //   }

  //   try {
  //     const { data } = await axios.post("http://localhost:5000/api/reviews", {
  //       productId: product._id,
  //       name: `${firstName} ${lastName}`,
  //       email,
  //       rating,
  //       comment,
  //       recommend,
  //       quality
  //     });

  //     setReviews(prev => [data.review, ...prev]);
  //     // Reset form
  //     setRating(0);
  //     setHover(0);
  //     setRecommend(null);
  //     setQuality(0);
  //     setFirstName("");
  //     setLastName("");
  //     setEmail("");
  //     setComment("");
  //     onClose();
  //   } catch (err) {
  //     console.error(err);
  //     alert("Failed to submit review. Try again later.");
  //   }
  // };

  const handleSubmit = async () => {
  // Trim inputs
  const trimmedFirst = firstName.trim();
  const trimmedLast = lastName.trim();
  const trimmedEmail = email.trim();
  const trimmedComment = comment.trim();

  if (!rating) return alert("Please select a rating!");
  if (!recommend) return alert("Please select if you recommend this item!");
  if (!quality) return alert("Please rate the build quality!");
  if (trimmedComment.length < 10) return alert("Comment must be at least 10 characters!");
  if (!trimmedFirst || !trimmedLast || !trimmedEmail) return alert("Please fill all your personal info!");

  try {
    const { data } = await axios.post("https://teezy-club-backend.vercel.app/api/reviews", {
      productId: product._id,
      name: `${trimmedFirst} ${trimmedLast}`,
      email: trimmedEmail,
      rating,
      comment: trimmedComment,
      recommend,
      quality
    });

    setReviews(prev => [data.review, ...prev]);

    // Reset form
    setRating(0);
    setHover(0);
    setRecommend(null);
    setQuality(0);
    setFirstName("");
    setLastName("");
    setEmail("");
    setComment("");
    onClose();
  } catch (err) {
    console.error(err);
    alert("Failed to submit review. Try again later.");
  }
};
  if (!isOpen || !product) return null;

  const productImage = product.image?.startsWith("http") ? product.image : `https://teezy-club-backend.vercel.app/${product.image}`;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-gray-950/60 backdrop-blur-sm p-3 transition-all">
      {/* Container with softer shadow and rounded-3xl */}
      <div className="bg-white w-full max-w-[600px] flex flex-col shadow-2xl shadow-purple-950/5 rounded-3xl animate-in fade-in zoom-in duration-300 overflow-hidden" style={{ maxHeight: '94vh' }}>
        
        {/* Header - Softened and cleaner */}
        <div className="px-7 py-5 flex justify-between items-center border-b border-gray-50 sticky top-0 bg-white z-20">
          <div className="flex items-center gap-3">
            <img src="/teezyclublogo.webp" alt="Teezy Club" className="h-6" />
            <span className="h-5 w-px bg-gray-200"></span>
            <span className="text-[12px] font-semibold text-gray-500 tracking-tight">Your Opinion Matters</span>
          </div>
          <button onClick={onClose} className="p-2.5 hover:bg-red-50 rounded-full transition-colors group">
            <FaTimes size={18} className="text-gray-400 group-hover:text-red-500" />
          </button>
        </div>

        {/* Scrollable Form - More spacious */}
        <div className="overflow-y-auto p-7 md:p-10 space-y-10 custom-scrollbar">
          {/* Product Info - Compact and polite */}
          <div className="flex items-center gap-5 p-4 bg-gray-50/50 rounded-xl border border-gray-100">
            <div className="w-16 h-16 bg-white rounded-lg border border-gray-100 flex-shrink-0 p-1.5 shadow-sm">
                <img src={productImage} alt="" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col flex-1">
              <h2 className="text-sm font-semibold text-gray-900 tracking-tight leading-snug">{product.name}</h2>
              <p className="text-[11px] text-gray-500 mt-1 uppercase font-medium tracking-wide">Tell us how it felt</p>
            </div>
          </div>

          {/* Star Rating - Purple accent and softer question */}
          <div className="space-y-4">
            <p className="text-sm md:text-base font-semibold text-gray-900 text-center">How would you rate your experience? *</p>
            <div className="flex justify-center gap-2.5">
              {[1,2,3,4,5].map(star => (
                <button key={star} type="button"
                  onMouseEnter={() => setHover(star)}
                  onMouseLeave={() => setHover(0)}
                  onClick={() => setRating(star)}
                  className="transition-transform active:scale-90">
                  <FaStar size={36} className={`transition-all duration-150 ${star <= (hover || rating) ? "text-amber-500 scale-110 drop-shadow-[0_2px_4px_rgba(245,158,11,0.2)]" : "text-gray-100"}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Feedback - Gray background and purple border on focus */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-tight text-gray-700">Detailed Feedback *</label>
            <textarea 
              placeholder="What did you love or dislike about the fit and fabric?" 
              className="w-full border-2 border-gray-100 p-5 text-sm h-36 rounded-xl focus:border-purple-300 focus:ring-1 focus:ring-purple-200 outline-none transition-all placeholder:text-gray-400 bg-gray-50/70 focus:bg-white"
              value={comment}
              onChange={e => setComment(e.target.value)}
            />
            <div className="flex justify-between items-center text-[10px] sm:text-xs">
              <span className={`${comment.length < 10 ? 'text-red-400' : 'text-green-500'} font-medium`}>
                {comment.length < 10 ? 'At least 10 characters required' : 'Perfect Length!'}
              </span>
              <p className="text-gray-400 font-medium">{comment.length} / 500</p>
            </div>
          </div>

          {/* Recommend - Brand purple active state and softer borders */}
          <div className="space-y-3.5">
            <p className="text-xs font-bold uppercase tracking-tight text-gray-700">Would you recommend this item? *</p>
            <div className="flex gap-4">
              <button onClick={() => setRecommend('yes')} className={`flex-1 flex items-center justify-center gap-2 py-3.5 border-2 rounded-xl text-xs font-bold uppercase transition-all tracking-wider ${recommend === 'yes' ? 'bg-purple-700 text-white border-purple-700 shadow-md shadow-purple-200' : 'border-gray-200 hover:border-purple-400 hover:text-purple-700'}`}>
                 <span>Yes, Absolutely</span>
              </button>
              <button onClick={() => setRecommend('no')} className={`flex-1 py-3.5 border-2 rounded-xl text-xs font-bold uppercase transition-all tracking-wider ${recommend === 'no' ? 'bg-zinc-700 text-white border-zinc-700 shadow-md shadow-zinc-200' : 'border-gray-200 hover:border-zinc-400 hover:text-zinc-700'}`}>No</button>
            </div>
          </div>

          {/* Quality - Modern segmented control with purple highlight */}
          <div className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-tight text-gray-700">Build Quality Assessment *</p>
            <div className="grid grid-cols-5 border border-gray-100 rounded-xl text-[13px] overflow-hidden bg-gray-50/50">
              {[1,2,3,4,5].map(n => (
                <button key={n} onClick={() => setQuality(n)} className={`py-4 border-r border-gray-100 last:border-0 transition-all font-bold ${quality===n ? "bg-purple-100 text-purple-900" : "hover:bg-purple-50"}`}>{n}</button>
              ))}
            </div>
            <div className="flex justify-between text-[11px] text-gray-400 uppercase font-semibold">
              <span className="text-gray-500">Poor</span>
              <span className="text-purple-700">Excellent</span>
            </div>
          </div>

          {/* Personal Info - Modern floating label style inputs */}
          <div className="space-y-5 pt-8 border-t border-gray-100">
            <div className="flex items-center gap-3">
              <FaUserCircle size={20} className="text-purple-400" />
              <p className="text-xs font-bold uppercase tracking-tight text-gray-700">Verify Your Identity</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <input type="text" placeholder="First Name" value={firstName} onChange={e=>setFirstName(e.target.value)} className="w-full border-b-2 border-gray-100 p-3.5 text-sm outline-none focus:border-purple-400 transition-colors bg-white" />
              <input type="text" placeholder="Last Name" value={lastName} onChange={e=>setLastName(e.target.value)} className="w-full border-b-2 border-gray-100 p-3.5 text-sm outline-none focus:border-purple-400 transition-colors bg-white" />
            </div>
            <input type="email" placeholder="Email Address (This will remain private)" value={email} onChange={e=>setEmail(e.target.value)} className="w-full border-b-2 border-gray-100 p-3.5 text-sm outline-none focus:border-purple-400 transition-colors bg-white" />
          </div>
        </div>

        {/* Submit Button - Soft Purple Gradient with good shadow */}
        <div className="p-7 md:p-8 border-t border-gray-50 bg-white">
          <button onClick={handleSubmit} className="w-full bg-purple-700 text-white py-5 rounded-xl text-xs font-semibold uppercase tracking-widest hover:bg-purple-800 transition-all active:scale-[0.98] shadow-lg shadow-purple-100 hover:shadow-purple-200">
            Post My Review
          </button>
          <p className="text-center mt-5 text-[10px] md:text-xs text-gray-400 font-medium">
            By submitting, you agree to our <span className="underline cursor-pointer text-purple-700 hover:text-purple-900">Terms of Service</span>
          </p>
        </div>
      </div>
    </div>
  );
}