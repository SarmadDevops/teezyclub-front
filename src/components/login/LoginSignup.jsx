// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Mail, Lock, User, ArrowRight, Sparkles, Eye, EyeOff } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import axios from "axios";

// export default function Auth() {
//   const [isSignup, setIsSignup] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleSignup = async (e) => {
//     e.preventDefault();
//     setIsLoading(true); setError(""); setSuccess("");
//     try {
//       await axios.post("http://localhost:5000/api/auth/signup", { name, email, password });
//       setSuccess("Account created! Ab login karo 🎉");
//       setName(""); setPassword(""); setEmail("");
//       setIsLoading(false);
//       setTimeout(() => { setIsSignup(false); setSuccess(""); }, 1500);
//     } catch (err) {
//       setError(err.response?.data?.message || "Signup failed. Try again.");
//       setIsLoading(false);
//     }
//   };

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setIsLoading(true); setError(""); setSuccess("");
//     try {
//       const { data } = await axios.post("http://localhost:5000/api/auth/login", { email, password });
//       localStorage.setItem("token", data.token);
//       localStorage.setItem("isLoggedIn", "true");
//       localStorage.setItem("user", JSON.stringify({ name: data.user?.name || email.split("@")[0], email }));
//       setSuccess("Welcome back! 🚀");
//       setIsLoading(false);
//       setTimeout(() => navigate("/Home"), 800);
//     } catch (err) {
//       setError(err.response?.data?.message || "Login failed. Check your credentials.");
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="relative min-h-[100dvh] w-full flex items-center justify-center bg-[#050505] px-4 sm:px-6 py-8 overflow-hidden font-sans">

//       {/* BG Blobs */}
//       <motion.div
//         animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, 50, 0] }}
//         transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
//         className="absolute top-[-10%] left-[-10%] w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-blue-600/20 rounded-full blur-[60px] sm:blur-[100px] pointer-events-none"
//       />
//       <motion.div
//         animate={{ scale: [1, 1.3, 1], x: [0, -40, 0], y: [0, -60, 0] }}
//         transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
//         className="absolute bottom-[-10%] right-[-10%] w-56 h-56 sm:w-80 sm:h-80 md:w-[500px] md:h-[500px] bg-purple-600/10 rounded-full blur-[60px] sm:blur-[120px] pointer-events-none"
//       />

//       <motion.div
//         initial={{ opacity: 0, y: 24 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//         className="w-full max-w-[340px] sm:max-w-[400px] md:max-w-[440px] z-10"
//       >
//         <div className="relative group">
//           <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 pointer-events-none" />

//           <div className="relative bg-[#0d0d0d]/90 backdrop-blur-3xl border border-white/10 rounded-2xl p-5 sm:p-7 md:p-10 shadow-2xl">

//             {/* Header */}
//             <div className="flex flex-col items-center mb-5 sm:mb-7 md:mb-8">
//               <motion.div
//                 whileHover={{ rotate: 180 }}
//                 transition={{ duration: 0.4 }}
//                 className="p-2 sm:p-2.5 md:p-3 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl border border-blue-500/30 text-blue-400 mb-3"
//               >
//                 <Sparkles size={20} className="sm:w-6 sm:h-6 md:w-7 md:h-7" />
//               </motion.div>
//               <h2 className="text-[22px] sm:text-3xl md:text-4xl font-black tracking-tight text-white mb-1 sm:mb-2 italic text-center">
//                 {isSignup ? "Join Teezy" : "Teezy Club"}
//               </h2>
//               <p className="text-gray-400 text-[10px] sm:text-xs md:text-[13px] font-medium text-center leading-relaxed px-2">
//                 {isSignup ? "Create your elite account today" : "Welcome back to the elite circle"}
//               </p>
//             </div>

//             {/* Error */}
//             <AnimatePresence mode="wait">
//               {error && (
//                 <motion.div key="error"
//                   initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
//                   className="mb-4 text-[10px] sm:text-[11px] md:text-xs font-semibold text-red-400 bg-red-400/10 border border-red-400/20 py-2.5 px-3 sm:px-4 rounded-xl text-center leading-relaxed"
//                 >
//                   {error}
//                 </motion.div>
//               )}
//             </AnimatePresence>

//             {/* Success */}
//             <AnimatePresence mode="wait">
//               {success && (
//                 <motion.div key="success"
//                   initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
//                   className="mb-4 text-[10px] sm:text-[11px] md:text-xs font-semibold text-green-400 bg-green-400/10 border border-green-400/20 py-2.5 px-3 sm:px-4 rounded-xl text-center"
//                 >
//                   {success}
//                 </motion.div>
//               )}
//             </AnimatePresence>

//             {/* Form */}
//             <form onSubmit={isSignup ? handleSignup : handleLogin} className="space-y-3 sm:space-y-3.5 md:space-y-4">

//               {/* Name field - signup only */}
//               <AnimatePresence>
//                 {isSignup && (
//                   <motion.div
//                     initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
//                     className="overflow-hidden"
//                   >
//                     <div className="space-y-1 sm:space-y-1.5 pt-0.5">
//                       <label className="block text-[9px] sm:text-[10px] uppercase tracking-[0.18em] font-bold text-gray-500 ml-0.5">
//                         Full Name
//                       </label>
//                       <div className="relative group/input">
//                         <User className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-blue-400 transition-colors w-4 h-4 sm:w-[17px] sm:h-[17px]" />
//                         <input
//                           required type="text" value={name} onChange={(e) => setName(e.target.value)}
//                           placeholder="John Doe"
//                           className="w-full bg-white/[0.04] text-white text-[13px] sm:text-sm md:text-[15px] pl-9 sm:pl-10 md:pl-11 pr-3 sm:pr-4 py-2.5 sm:py-3 md:py-3.5 rounded-xl border border-white/10 focus:border-blue-500/50 focus:bg-white/[0.07] outline-none transition-all placeholder:text-gray-600"
//                         />
//                       </div>
//                     </div>
//                   </motion.div>
//                 )}
//               </AnimatePresence>

//               {/* Email */}
//               <div className="space-y-1 sm:space-y-1.5">
//                 <label className="block text-[9px] sm:text-[10px] uppercase tracking-[0.18em] font-bold text-gray-500 ml-0.5">
//                   Email Address
//                 </label>
//                 <div className="relative group/input">
//                   <Mail className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-blue-400 transition-colors w-4 h-4 sm:w-[17px] sm:h-[17px]" />
//                   <input
//                     required type="email" value={email} onChange={(e) => setEmail(e.target.value)}
//                     placeholder="name@company.com"
//                     className="w-full bg-white/[0.04] text-white text-[13px] sm:text-sm md:text-[15px] pl-9 sm:pl-10 md:pl-11 pr-3 sm:pr-4 py-2.5 sm:py-3 md:py-3.5 rounded-xl border border-white/10 focus:border-blue-500/50 focus:bg-white/[0.07] outline-none transition-all placeholder:text-gray-600"
//                   />
//                 </div>
//               </div>

//               {/* Password */}
//               <div className="space-y-1 sm:space-y-1.5">
//                 <label className="block text-[9px] sm:text-[10px] uppercase tracking-[0.18em] font-bold text-gray-500 ml-0.5">
//                   Password
//                 </label>
//                 <div className="relative group/input">
//                   <Lock className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-blue-400 transition-colors w-4 h-4 sm:w-[17px] sm:h-[17px]" />
//                   <input
//                     required type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)}
//                     placeholder="••••••••"
//                     className="w-full bg-white/[0.04] text-white text-[13px] sm:text-sm md:text-[15px] pl-9 sm:pl-10 md:pl-11 pr-9 sm:pr-10 md:pr-12 py-2.5 sm:py-3 md:py-3.5 rounded-xl border border-white/10 focus:border-blue-500/50 focus:bg-white/[0.07] outline-none transition-all placeholder:text-gray-600"
//                   />
//                   <button type="button" onClick={() => setShowPassword(!showPassword)}
//                     className="absolute right-3 sm:right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
//                   >
//                     {showPassword
//                       ? <EyeOff className="w-4 h-4 sm:w-[17px] sm:h-[17px]" />
//                       : <Eye className="w-4 h-4 sm:w-[17px] sm:h-[17px]" />
//                     }
//                   </button>
//                 </div>
//               </div>

//               {/* Submit Button */}
//               <button
//                 type="submit" disabled={isLoading}
//                 className="w-full mt-1 py-2.5 sm:py-3 md:py-[14px] rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[13px] sm:text-sm md:text-[15px] font-bold hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 group"
//               >
//                 {isLoading ? (
//                   <span className="flex items-center gap-2">
//                     <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                       <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
//                       <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
//                     </svg>
//                     Processing...
//                   </span>
//                 ) : (
//                   <>
//                     {isSignup ? "Create Account" : "Sign In"}
//                     <ArrowRight className="w-4 h-4 sm:w-[17px] sm:h-[17px] group-hover:translate-x-1 transition-transform" />
//                   </>
//                 )}
//               </button>
//             </form>

//             {/* Toggle */}
//             <div className="mt-5 sm:mt-7 md:mt-8 text-center">
//               <button
//                 onClick={() => { setIsSignup(!isSignup); setError(""); setSuccess(""); }}
//                 className="text-[10px] sm:text-[11px] md:text-sm text-gray-500 hover:text-white transition-colors flex items-center justify-center w-full gap-1 flex-wrap leading-relaxed"
//               >
//                 {isSignup ? "Already a member?" : "New to the club?"}
//                 <span className="text-blue-400 font-bold hover:underline underline-offset-4">
//                   {isSignup ? "Login here" : "Sign up now"}
//                 </span>
//               </button>
//             </div>

//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// }



// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Mail, Lock, User, ArrowRight, Sparkles, Eye, EyeOff } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";

// export default function Auth() {
//   const [isSignup, setIsSignup] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const navigate = useNavigate();

//   // Handle Frontend-only Signup
//   const handleSignup = (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setError("");
//     setSuccess("");

//     // Fake loading delay
//     setTimeout(() => {
//       setSuccess("Account created! Ab login karo 🎉");
//       setName(""); setPassword(""); setEmail("");
//       setIsLoading(false);
      
//       // Kuch der baad login screen par shift kar do
//       setTimeout(() => {
//         setIsSignup(false);
//         setSuccess("");
//       }, 1500);
//     }, 1000);
//   };

//   // Handle Frontend-only Login
//  // Handle Frontend-only Login
//   const handleLogin = (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setError("");
//     setSuccess("");

//     // Fake loading delay
//     setTimeout(() => {
//       // 1. Mock validation
//       if (email && password.length >= 6) {
        
//         // 2. Check if it's Admin or User
//         const isAdmin = email === "admin@teezy.com" && password === "admin123";

//         if (isAdmin) {
//           // Admin Session
//           localStorage.setItem("isLoggedIn", "true");
//           localStorage.setItem("role", "admin");
//           localStorage.setItem("user", JSON.stringify({ name: "Admin", email }));
          
//           setSuccess("Welcome Boss! Opening Dashboard... 🛠️");
//           setIsLoading(false);
          
//           // Navigate to Dashboard
//           setTimeout(() => navigate("/Dashboard"), 800);
          
//         } else {
//           // Regular User Session
//           localStorage.setItem("isLoggedIn", "true");
//           localStorage.setItem("role", "user");
//           localStorage.setItem("user", JSON.stringify({ name: email.split("@")[0], email }));
          
//           setSuccess("Welcome back! 🚀");
//           setIsLoading(false);
          
//           // Navigate to Home
//           setTimeout(() => navigate("/Home"), 800);
//         }
//       } else {
//         setError("Invalid credentials or password too short.");
//         setIsLoading(false);
//       }
//     }, 1000);
//   };
//   return (
//     <div className="relative min-h-[100dvh] w-full flex items-center justify-center bg-[#050505] px-4 sm:px-6 py-8 overflow-hidden font-sans">
      
//       {/* BG Blobs (Animations) */}
//       <motion.div
//         animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, 50, 0] }}
//         transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
//         className="absolute top-[-10%] left-[-10%] w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-blue-600/20 rounded-full blur-[60px] sm:blur-[100px] pointer-events-none"
//       />
//       <motion.div
//         animate={{ scale: [1, 1.3, 1], x: [0, -40, 0], y: [0, -60, 0] }}
//         transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
//         className="absolute bottom-[-10%] right-[-10%] w-56 h-56 sm:w-80 sm:h-80 md:w-[500px] md:h-[500px] bg-purple-600/10 rounded-full blur-[60px] sm:blur-[120px] pointer-events-none"
//       />

//       <motion.div
//         initial={{ opacity: 0, y: 24 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//         className="w-full max-w-[340px] sm:max-w-[400px] md:max-w-[440px] z-10"
//       >
//         <div className="relative group">
//           <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 pointer-events-none" />

//           <div className="relative bg-[#0d0d0d]/90 backdrop-blur-3xl border border-white/10 rounded-2xl p-5 sm:p-7 md:p-10 shadow-2xl">

//             {/* Header */}
//             <div className="flex flex-col items-center mb-5 sm:mb-7 md:mb-8">
//               <motion.div
//                 whileHover={{ rotate: 180 }}
//                 transition={{ duration: 0.4 }}
//                 className="p-2 sm:p-2.5 md:p-3 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl border border-blue-500/30 text-blue-400 mb-3"
//               >
//                 <Sparkles size={20} className="sm:w-6 sm:h-6 md:w-7 md:h-7" />
//               </motion.div>
//               <h2 className="text-[22px] sm:text-3xl md:text-4xl font-black tracking-tight text-white mb-1 sm:mb-2 italic text-center">
//                 {isSignup ? "Join Teezy" : "Teezy Club"}
//               </h2>
//               <p className="text-gray-400 text-[10px] sm:text-xs md:text-[13px] font-medium text-center leading-relaxed px-2">
//                 {isSignup ? "Create your elite account today" : "Welcome back to the elite circle"}
//               </p>
//             </div>

//             {/* Feedback Messages */}
//             <AnimatePresence mode="wait">
//               {error && (
//                 <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
//                   className="mb-4 text-[10px] sm:text-xs font-semibold text-red-400 bg-red-400/10 border border-red-400/20 py-2.5 px-4 rounded-xl text-center"
//                 >
//                   {error}
//                 </motion.div>
//               )}
//               {success && (
//                 <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
//                   className="mb-4 text-[10px] sm:text-xs font-semibold text-green-400 bg-green-400/10 border border-green-400/20 py-2.5 px-4 rounded-xl text-center"
//                 >
//                   {success}
//                 </motion.div>
//               )}
//             </AnimatePresence>

//             <form onSubmit={isSignup ? handleSignup : handleLogin} className="space-y-3 sm:space-y-4">
              
//               {/* Name field - signup only */}
//               <AnimatePresence>
//                 {isSignup && (
//                   <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
//                     <div className="space-y-1.5 pt-0.5">
//                       <label className="block text-[9px] uppercase tracking-[0.18em] font-bold text-gray-500 ml-0.5">Full Name</label>
//                       <div className="relative group/input">
//                         <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-blue-400 transition-colors w-[17px] h-[17px]" />
//                         <input
//                           required type="text" value={name} onChange={(e) => setName(e.target.value)}
//                           placeholder="John Doe"
//                           className="w-full bg-white/[0.04] text-white text-sm pl-10 pr-4 py-3 rounded-xl border border-white/10 focus:border-blue-500/50 outline-none transition-all placeholder:text-gray-600"
//                         />
//                       </div>
//                     </div>
//                   </motion.div>
//                 )}
//               </AnimatePresence>

//               {/* Email */}
//               <div className="space-y-1.5">
//                 <label className="block text-[9px] uppercase tracking-[0.18em] font-bold text-gray-500 ml-0.5">Email Address</label>
//                 <div className="relative group/input">
//                   <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-blue-400 transition-colors w-[17px] h-[17px]" />
//                   <input
//                     required type="email" value={email} onChange={(e) => setEmail(e.target.value)}
//                     placeholder="name@company.com"
//                     className="w-full bg-white/[0.04] text-white text-sm pl-10 pr-4 py-3 rounded-xl border border-white/10 focus:border-blue-500/50 outline-none transition-all placeholder:text-gray-600"
//                   />
//                 </div>
//               </div>

//               {/* Password */}
//               <div className="space-y-1.5">
//                 <label className="block text-[9px] uppercase tracking-[0.18em] font-bold text-gray-500 ml-0.5">Password</label>
//                 <div className="relative group/input">
//                   <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-blue-400 transition-colors w-[17px] h-[17px]" />
//                   <input
//                     required type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)}
//                     placeholder="••••••••"
//                     className="w-full bg-white/[0.04] text-white text-sm pl-10 pr-12 py-3 rounded-xl border border-white/10 focus:border-blue-500/50 outline-none transition-all placeholder:text-gray-600"
//                   />
//                   <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors">
//                     {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
//                   </button>
//                 </div>
//               </div>

//               <button
//                 type="submit" disabled={isLoading}
//                 className="w-full mt-1 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-bold hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] active:scale-95 disabled:opacity-50 transition-all flex items-center justify-center gap-2 group"
//               >
//                 {isLoading ? "Processing..." : (
//                   <>
//                     {isSignup ? "Create Account" : "Sign In"}
//                     <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
//                   </>
//                 )}
//               </button>
//             </form>

//             {/* Toggle Link */}
//             <div className="mt-8 text-center">
//               <button
//                 onClick={() => { setIsSignup(!isSignup); setError(""); setSuccess(""); }}
//                 className="text-xs text-gray-500 hover:text-white transition-colors flex items-center justify-center w-full gap-1"
//               >
//                 {isSignup ? "Already a member?" : "New to the club?"}
//                 <span className="text-blue-400 font-bold hover:underline underline-offset-4">
//                   {isSignup ? "Login here" : "Sign up now"}
//                 </span>
//               </button>
//             </div>

//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// }
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, User, ArrowRight, Sparkles, Eye, EyeOff } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios"; // ✅ import axios

export default function Auth() {
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

//   // ✅ Backend Signup
//   const handleSignup = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setError("");
//     setSuccess("");

//     try {
//       const response = await axios.post("/api/auth/signup", { name, email, password });
//       setSuccess(response.data.message);
//       setName(""); setEmail(""); setPassword("");
      
//       // Auto switch to login
//       setTimeout(() => {
//         setIsSignup(false);
//         setSuccess("");
//       }, 1500);
//     } catch (err) {
//       setError(err.response?.data?.message || "Something went wrong!");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // ✅ Backend Login
// const handleLogin = async (e) => {
//   e.preventDefault();
//   setIsLoading(true);
//   setError("");
//   setSuccess("");

//   try {
//     const response = await axios.post("http://localhost:5000/api/auth/login", {
//       email,
//       password
//     });

//     const { token, user, message } = response.data;
//     localStorage.setItem("token", token);
//     localStorage.setItem("user", JSON.stringify(user));
//     localStorage.setItem("isLoggedIn", "true");
//     localStorage.setItem("role", user.role);

//     setSuccess(message);

//     setTimeout(() => {
//       if (user.role === "admin") navigate("/Dashboard");
//       else navigate("/Home");
//     }, 800);
//   } catch (err) {
//     setError(err.response?.data?.message || "Login failed!");
//   } finally {
//     setIsLoading(false);
//   }
// };
 const API_URL = "http://localhost:5000/api/auth";

  const handleSignup = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await axios.post(`${API_URL}/signup`, { name, email, password });
      setSuccess(res.data.message);
      setName(""); setEmail(""); setPassword("");
      setTimeout(() => setIsSignup(false), 1000);
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await axios.post(`${API_URL}/login`, { email, password });
      const { token, user, message } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", user.role);

      setSuccess(message);

      setTimeout(() => {
        if (user.role === "admin") navigate("/Dashboard");
        else navigate("/Home");
      }, 800);
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="relative min-h-[100dvh] w-full flex items-center justify-center bg-[#050505] px-4 sm:px-6 py-8 overflow-hidden font-sans">
      {/* BG Blobs */}
      <motion.div animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, 50, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="absolute top-[-10%] left-[-10%] w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-blue-600/20 rounded-full blur-[60px] sm:blur-[100px] pointer-events-none" />
      <motion.div animate={{ scale: [1, 1.3, 1], x: [0, -40, 0], y: [0, -60, 0] }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="absolute bottom-[-10%] right-[-10%] w-56 h-56 sm:w-80 sm:h-80 md:w-[500px] md:h-[500px] bg-purple-600/10 rounded-full blur-[60px] sm:blur-[120px] pointer-events-none" />

      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-[340px] sm:max-w-[400px] md:max-w-[440px] z-10">
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 pointer-events-none" />
          <div className="relative bg-[#0d0d0d]/90 backdrop-blur-3xl border border-white/10 rounded-2xl p-5 sm:p-7 md:p-10 shadow-2xl">

            {/* Header */}
            <div className="flex flex-col items-center mb-5 sm:mb-7 md:mb-8">
              <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.4 }} className="p-2 sm:p-2.5 md:p-3 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl border border-blue-500/30 text-blue-400 mb-3">
                <Sparkles size={20} className="sm:w-6 sm:h-6 md:w-7 md:h-7" />
              </motion.div>
              <h2 className="text-[22px] sm:text-3xl md:text-4xl font-black tracking-tight text-white mb-1 sm:mb-2 italic text-center">
                {isSignup ? "Join Teezy" : "Teezy Club"}
              </h2>
              <p className="text-gray-400 text-[10px] sm:text-xs md:text-[13px] font-medium text-center leading-relaxed px-2">
                {isSignup ? "Create your elite account today" : "Welcome back to the elite circle"}
              </p>
            </div>

            {/* Feedback */}
            <AnimatePresence mode="wait">
              {error && <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="mb-4 text-[10px] sm:text-xs font-semibold text-red-400 bg-red-400/10 border border-red-400/20 py-2.5 px-4 rounded-xl text-center">{error}</motion.div>}
              {success && <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="mb-4 text-[10px] sm:text-xs font-semibold text-green-400 bg-green-400/10 border border-green-400/20 py-2.5 px-4 rounded-xl text-center">{success}</motion.div>}
            </AnimatePresence>

            {/* Form */}
            <form onSubmit={isSignup ? handleSignup : handleLogin} className="space-y-3 sm:space-y-4">
              {isSignup && (
                <div className="space-y-1.5 pt-0.5">
                  <label className="block text-[9px] uppercase tracking-[0.18em] font-bold text-gray-500 ml-0.5">Full Name</label>
                  <div className="relative group/input">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-blue-400 transition-colors w-[17px] h-[17px]" />
                    <input required type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" className="w-full bg-white/[0.04] text-white text-sm pl-10 pr-4 py-3 rounded-xl border border-white/10 focus:border-blue-500/50 outline-none transition-all placeholder:text-gray-600" />
                  </div>
                </div>
              )}

              {/* Email */}
              <div className="space-y-1.5">
                <label className="block text-[9px] uppercase tracking-[0.18em] font-bold text-gray-500 ml-0.5">Email Address</label>
                <div className="relative group/input">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-blue-400 transition-colors w-[17px] h-[17px]" />
                  <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" className="w-full bg-white/[0.04] text-white text-sm pl-10 pr-4 py-3 rounded-xl border border-white/10 focus:border-blue-500/50 outline-none transition-all placeholder:text-gray-600" />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="block text-[9px] uppercase tracking-[0.18em] font-bold text-gray-500 ml-0.5">Password</label>
                <div className="relative group/input">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-blue-400 transition-colors w-[17px] h-[17px]" />
                  <input required type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full bg-white/[0.04] text-white text-sm pl-10 pr-12 py-3 rounded-xl border border-white/10 focus:border-blue-500/50 outline-none transition-all placeholder:text-gray-600" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors">{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
                </div>
              </div>

              <button type="submit" disabled={isLoading} className="w-full mt-1 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-bold hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] active:scale-95 disabled:opacity-50 transition-all flex items-center justify-center gap-2 group">
                {isLoading ? "Processing..." : (<>{isSignup ? "Create Account" : "Sign In"}<ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" /></>)}
              </button>
            </form>

            {/* Toggle */}
            <div className="mt-8 text-center">
              <button onClick={() => { setIsSignup(!isSignup); setError(""); setSuccess(""); }} className="text-xs text-gray-500 hover:text-white transition-colors flex items-center justify-center w-full gap-1">
                {isSignup ? "Already a member?" : "New to the club?"}
                <span className="text-blue-400 font-bold hover:underline underline-offset-4">{isSignup ? "Login here" : "Sign up now"}</span>
              </button>
            </div>

          </div>
        </div>
      </motion.div>
    </div>
  );
}