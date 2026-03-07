// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { 
//   Trash2, Mail, Send, Search, RefreshCw, X, MessageSquare, Globe
// } from "lucide-react";
// import toast, { Toaster } from "react-hot-toast";

// export default function AdminNewsletter() {
//   const [subscribers, setSubscribers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedRecipient, setSelectedRecipient] = useState(null); 
//   const [replySubject, setReplySubject] = useState("");
//   const [replyMessage, setReplyMessage] = useState("");
//   const [isSending, setIsSending] = useState(false);

//   const fetchSubscribers = async () => {
//     setLoading(true);
//     try {
//       const res = await axios.get("http://localhost:5000/api/newsletter/subscribers");
//       setSubscribers(res.data);
//     } catch (error) {
//       console.error(error);
//       toast.error("Failed to fetch subscribers");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => { fetchSubscribers(); }, []);

//   const handleDelete = async (id, email) => {
//     if (window.confirm("Are you sure?")) {
//       try {
//         await axios.delete(`http://localhost:5000/api/newsletter/unsubscribe/${email}`);
//         setSubscribers(subscribers.filter(sub => sub._id !== id));
//         toast.success("Subscriber removed");
//       } catch (err) {
//         toast.error("Error deleting subscriber");
//       }
//     }
//   };

//   const handleSendEmail = async () => {
//     if (!replySubject || !replyMessage) {
//       toast.error("Subject and message are required");
//       return;
//     }
//     setIsSending(true);
//     try {
//       const payload = { subject: replySubject, text: replyMessage };
//       if (selectedRecipient !== "all") payload.email = selectedRecipient; // single email
//       await axios.post("http://localhost:5000/api/newsletter/send-email", payload);
//       setSelectedRecipient(null);
//       setReplySubject("");
//       setReplyMessage("");
//       toast.success("Email dispatched successfully");
//     } catch (error) {
//       toast.error("Failed to send email");
//     } finally {
//       setIsSending(false);
//     }
//   };

//   const filteredSubscribers = subscribers.filter(sub => 
//     sub.email.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   return (
//     <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
//       {/* React Toast Container */}
//       <Toaster position="top-right" reverseOrder={false} />

//       {/* --- MODAL --- */}
//       {selectedRecipient && (
//         <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/10 backdrop-blur-md">
//           <div className="bg-white border border-slate-200 w-full max-w-md rounded-2xl shadow-2xl animate-in fade-in zoom-in duration-200">
//             <div className="flex justify-between items-center px-6 py-5 border-b border-slate-100">
//               <h3 className="text-sm font-bold flex items-center gap-2">
//                 {selectedRecipient === "all" ? <Globe size={16} className="text-blue-600" /> : <MessageSquare size={16} className="text-blue-600" />}
//                 {selectedRecipient === "all" ? "Global Broadcast" : "Direct Reply"}
//               </h3>
//               <button onClick={() => setSelectedRecipient(null)} className="text-slate-400 hover:text-slate-600 transition p-1">
//                 <X size={20} />
//               </button>
//             </div>
//             <div className="p-6 space-y-4">
//               <div className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">
//                 Recipient: <span className="text-blue-600 ml-1">{selectedRecipient === "all" ? "All Subscribers" : selectedRecipient}</span>
//               </div>
//               <input 
//                 type="text"
//                 value={replySubject}
//                 onChange={(e) => setReplySubject(e.target.value)}
//                 placeholder="Subject line"
//                 className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:border-blue-500 outline-none transition"
//               />
//               <textarea 
//                 rows={5}
//                 value={replyMessage}
//                 onChange={(e) => setReplyMessage(e.target.value)}
//                 placeholder="Write your message here..."
//                 className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:border-blue-500 outline-none transition resize-none"
//               />
//               <button 
//                 onClick={handleSendEmail}
//                 disabled={isSending}
//                 className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200 disabled:opacity-50"
//               >
//                 {isSending ? <RefreshCw size={16} className="animate-spin" /> : <><Send size={16} /> Send Dispatch</>}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* --- MAIN INTERFACE --- */}
//       <div className="max-w-5xl mx-auto py-12 px-6">
//         {/* Header */}
//         <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
//           <div>
//             <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
//               Newsletter
            
//             </h1>
//             <p className="text-sm text-slate-500 mt-1 italic">Managing {subscribers.length} active readers in your community</p>
//           </div>
//           <div className="flex gap-3">
//             <button 
//               onClick={() => setSelectedRecipient("all")}
//               className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-2 active:scale-95"
//             >
//               <Globe size={14} /> Send to All
//             </button>
//             <button onClick={fetchSubscribers} className="p-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-600 transition shadow-sm">
//               <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
//             </button>
//           </div>
//         </header>

//         {/* Search */}
//         <div className="relative mb-6">
//           <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
//           <input 
//             type="text" 
//             placeholder="Search by email..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             className="w-full md:w-96 bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-12 pr-4 text-sm focus:bg-white focus:border-blue-500/50 outline-none transition shadow-sm"
//           />
//         </div>

//         {/* Table */}
//         <div className="bg-white border border-slate-100 rounded-2xl shadow overflow-hidden">
//           <table className="w-full text-left">
//             <thead>
//               <tr className="bg-slate-50/50 border-b border-slate-100 text-slate-400 text-[11px] uppercase font-bold tracking-[0.1em]">
//                 <th className="px-6 py-4">Recipient</th>
//                 <th className="px-6 py-4">Date Joined</th>
//                 <th className="px-6 py-4 text-right">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-50">
//               {loading ? (
//                 <tr><td colSpan={3} className="px-6 py-12 text-center text-sm text-slate-400">Loading subscribers...</td></tr>
//               ) : filteredSubscribers.map((sub) => (
//                 <tr key={sub._id} className="hover:bg-blue-50/20 transition-colors">
//                   <td className="px-6 py-4 flex items-center gap-3">
//                     <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-[10px]">{sub.email.substring(0,2).toUpperCase()}</div>
//                     <span className="text-sm font-semibold text-slate-700">{sub.email}</span>
//                   </td>
//                   <td className="px-6 py-4">
//                     <span className="text-xs text-slate-500 font-medium">{new Date(sub.createdAt).toLocaleDateString()}</span>
//                   </td>
//                   <td className="px-6 py-4 text-right flex justify-end gap-2">
//                     <button 
//                       onClick={() => setSelectedRecipient(sub.email)}
//                       className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition"
//                       title="Reply"
//                     ><MessageSquare size={16} /></button>
//                     <button 
//                       onClick={() => handleDelete(sub._id, sub.email)}
//                       className="p-2 text-rose-500 bg-rose-50 hover:bg-rose-100 rounded-lg transition"
//                       title="Remove"
//                     ><Trash2 size={16} /></button>
//                   </td>
//                 </tr>
//               ))}
//               {filteredSubscribers.length === 0 && !loading && (
//                 <tr><td colSpan={3} className="p-12 text-center text-sm text-slate-400">No subscribers found.</td></tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Footer */}
//         <footer className="mt-8 flex justify-between items-center px-2 text-[10px] text-slate-400 uppercase tracking-widest">
//           <span className="flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> Newsletter Engine v2.0</span>
//           <span>Designed for Performance</span>
//         </footer>

//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import axios from "axios";
import { 
  Trash2, Send, Search, RefreshCw, X, MessageSquare, Globe
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function AdminNewsletter() {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRecipient, setSelectedRecipient] = useState(null); 
  const [replySubject, setReplySubject] = useState("");
  const [replyMessage, setReplyMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const fetchSubscribers = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/newsletter/subscribers");
      setSubscribers(res.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch subscribers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSubscribers(); }, []);

  const handleDelete = async (id, email) => {
    if (window.confirm("Are you sure?")) {
      try {
        await axios.delete(`http://localhost:5000/api/newsletter/unsubscribe/${email}`);
        setSubscribers(subscribers.filter(sub => sub._id !== id));
        toast.success("Subscriber removed");
      } catch (err) {
        toast.error("Error deleting subscriber");
      }
    }
  };

  const handleSendEmail = async () => {
    if (!replySubject || !replyMessage) {
      toast.error("Subject and message are required");
      return;
    }
    setIsSending(true);
    try {
      const payload = { subject: replySubject, text: replyMessage };
      if (selectedRecipient !== "all") payload.email = selectedRecipient;
      await axios.post("http://localhost:5000/api/newsletter/send-email", payload);
      setSelectedRecipient(null);
      setReplySubject("");
      setReplyMessage("");
      toast.success("Email dispatched successfully");
    } catch (error) {
      toast.error("Failed to send email");
    } finally {
      setIsSending(false);
    }
  };

  const filteredSubscribers = subscribers.filter(sub => 
    sub.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased px-2 md:px-6">
      <Toaster position="top-right" reverseOrder={false} />

      {/* MODAL */}
      {selectedRecipient && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-900/10 backdrop-blur-md">
          <div className="bg-white border border-slate-200 w-full max-w-md rounded-2xl shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center px-4 py-3 border-b border-slate-100">
              <h3 className="text-sm font-bold flex items-center gap-2">
                {selectedRecipient === "all" ? <Globe size={16} className="text-blue-600" /> : <MessageSquare size={16} className="text-blue-600" />}
                {selectedRecipient === "all" ? "Global Broadcast" : "Direct Reply"}
              </h3>
              <button onClick={() => setSelectedRecipient(null)} className="text-slate-400 hover:text-slate-600 transition p-1">
                <X size={20} />
              </button>
            </div>
            <div className="p-4 sm:p-6 space-y-3">
              <div className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                Recipient: <span className="text-blue-600 ml-1">{selectedRecipient === "all" ? "All Subscribers" : selectedRecipient}</span>
              </div>
              <input 
                type="text"
                value={replySubject}
                onChange={(e) => setReplySubject(e.target.value)}
                placeholder="Subject line"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-sm focus:border-blue-500 outline-none transition"
              />
              <textarea 
                rows={4}
                value={replyMessage}
                onChange={(e) => setReplyMessage(e.target.value)}
                placeholder="Write your message here..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-sm focus:border-blue-500 outline-none transition resize-none"
              />
              <button 
                onClick={handleSendEmail}
                disabled={isSending}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                {isSending ? <RefreshCw size={16} className="animate-spin" /> : <><Send size={16} /> Send</>}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HEADER */}
      <div className="max-w-5xl mx-auto py-6">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              Newsletter
            </h1>
            <p className="text-sm text-slate-500 mt-1 italic">Managing {subscribers.length} active readers</p>
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            <button 
              onClick={() => setSelectedRecipient("all")}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold rounded-xl flex items-center gap-1 active:scale-95"
            >
              <Globe size={14} /> Send to All
            </button>
            <button onClick={fetchSubscribers} className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-600 transition shadow-sm">
              <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
            </button>
          </div>
        </header>

        {/* SEARCH */}
        <div className="relative mb-4 sm:mb-6 w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text"
            placeholder="Search by email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 pl-10 pr-3 text-sm focus:bg-white focus:border-blue-500 outline-none transition shadow-sm"
          />
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto bg-white border border-slate-100 rounded-2xl shadow">
          <table className="w-full text-left min-w-[500px] sm:min-w-full">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-slate-400 text-[11px] uppercase font-bold tracking-[0.1em]">
                <th className="px-4 py-3">Recipient</th>
                <th className="px-4 py-3">Date Joined</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr><td colSpan={3} className="px-4 py-8 text-center text-sm text-slate-400">Loading subscribers...</td></tr>
              ) : filteredSubscribers.map((sub) => (
                <tr key={sub._id} className="hover:bg-blue-50/20 transition-colors">
                  <td className="px-4 py-3 flex items-center gap-2 sm:gap-3">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-[10px] sm:text-[12px]">{sub.email.substring(0,2).toUpperCase()}</div>
                    <span className="text-sm font-semibold text-slate-700 break-all">{sub.email}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-500">{new Date(sub.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-right flex justify-end gap-1 sm:gap-2">
                    <button 
                      onClick={() => setSelectedRecipient(sub.email)}
                      className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition"
                      title="Reply"
                    ><MessageSquare size={16} /></button>
                    <button 
                      onClick={() => handleDelete(sub._id, sub.email)}
                      className="p-2 text-rose-500 bg-rose-50 hover:bg-rose-100 rounded-lg transition"
                      title="Remove"
                    ><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
              {filteredSubscribers.length === 0 && !loading && (
                <tr><td colSpan={3} className="p-6 text-center text-sm text-slate-400">No subscribers found.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* FOOTER */}
        <footer className="mt-6 flex flex-col sm:flex-row justify-between items-center px-2 text-[10px] text-slate-400 uppercase tracking-widest gap-2 sm:gap-0">
          <span className="flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> Newsletter Engine v2.0</span>
          <span>Designed for Performance</span>
        </footer>

      </div>
    </div>
  );
}