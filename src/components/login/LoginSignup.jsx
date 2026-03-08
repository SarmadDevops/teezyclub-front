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

 const API_URL = "https://teezy-club-backend.vercel.app/api/auth";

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