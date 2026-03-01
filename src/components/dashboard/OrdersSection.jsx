// import React, { useState, useEffect } from "react";
// import { Mail, Reply, X, Send, MessageSquare, Clock, User } from "lucide-react";
// import axios from "axios";
// import toast, { Toaster } from "react-hot-toast";

// export default function OrdersSection() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [activeOrder, setActiveOrder] = useState(null);
//   const [replyMessage, setReplyMessage] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [orders, setOrders] = useState([]);

//   useEffect(() => {
//     document.body.style.overflow = isOpen ? "hidden" : "unset";
//   }, [isOpen]);

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   const fetchOrders = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/orders");
//       setOrders(res.data);
//     } catch (error) {
//       console.error(error);
//       toast.error("Failed to fetch orders!");
//     }
//   };

//   const openModal = (order) => {
//     setActiveOrder(order);
//     setReplyMessage("");
//     setIsOpen(true);
//   };

//   const sendReply = async () => {
//     if (!replyMessage.trim()) return toast.error("Message cannot be empty!");
//     setLoading(true);
//     const toastId = toast.loading("Sending reply...");

//     try {
//       await axios.post("http://localhost:5000/api/orders/reply", {
//         orderId: activeOrder._id,
//         message: replyMessage,
//       });
//       toast.success("Reply sent successfully!", { id: toastId });
//       setIsOpen(false);
//       setReplyMessage("");
//     } catch (error) {
//       console.error(error);
//       toast.error("Failed to send reply!", { id: toastId });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="w-full min-h-screen bg-[#FDFDFD] font-sans antialiased text-slate-900">
//       <Toaster position="top-right" reverseOrder={false} />

//       <main className="max-w-5xl mx-auto p-5 md:p-10">
//         <div className="flex items-center justify-between mb-8 border-b border-slate-100 pb-6">
//           <div>
//             <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-slate-900">Inbox</h2>
//             <p className="text-slate-500 text-[11px] md:text-xs font-medium uppercase tracking-wider mt-1">{orders.length} Pending Inquiries</p>
//           </div>
//           <div className="h-9 w-9 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center border border-slate-200 font-bold text-xs shadow-sm">AR</div>
//         </div>

//         <div className="space-y-3">
//           {orders.map((order) => (
//             <div key={order._id} onClick={() => openModal(order)} className="group bg-white p-4 rounded-2xl flex items-center justify-between border border-slate-100 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 cursor-pointer">
//               <div className="flex items-center gap-4 min-w-0">
//                 <div className="h-10 w-10 shrink-0 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
//                   <Mail size={18} />
//                 </div>
//                 <div className="min-w-0">
//                   <h4 className="font-bold text-sm md:text-base text-slate-800 truncate">{order.customerEmail}</h4>
//                   <div className="flex items-center gap-2.5 mt-0.5">
//                     <p className="text-[11px] font-bold text-blue-600 uppercase tracking-tight">{order.cart.map(i => i.name).join(", ")}</p>
//                     <span className="text-[10px] text-slate-400 flex items-center gap-1 font-medium bg-slate-50 px-1.5 py-0.5 rounded">
//                       <Clock size={11} /> {new Date(order.createdAt).toLocaleTimeString()}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//               <button className="bg-blue-600 text-white px-5 py-2 md:py-2.5 rounded-xl text-[11px] font-black uppercase tracking-wider shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95 flex items-center gap-2">
//                 Reply <Reply size={14} strokeWidth={3} />
//               </button>
//             </div>
//           ))}
//         </div>
//       </main>

//       {isOpen && (
//         <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px]">
//           <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
//             <div className="px-6 py-5 flex justify-between items-center bg-slate-50/30 border-b border-slate-50">
//               <div className="flex items-center gap-2">
//                 <MessageSquare size={16} className="text-blue-600" />
//                 <h3 className="font-black text-slate-800 text-[11px] uppercase tracking-[0.2em]">Quick Respond</h3>
//               </div>
//               <button onClick={() => setIsOpen(false)} className="h-8 w-8 hover:bg-red-50 hover:text-red-500 rounded-full text-slate-400 transition-all flex items-center justify-center">
//                 <X size={18} />
//               </button>
//             </div>

//             <div className="p-6 md:p-8 space-y-5">
//               <div className="flex flex-col gap-2">
//                 <div className="flex items-center gap-2 px-3 py-2 bg-slate-100/50 rounded-xl border border-slate-200/60 w-fit">
//                   <User size={12} className="text-slate-400" />
//                   <span className="text-[12px] font-bold text-slate-600 truncate max-w-[200px] md:max-w-full">To: {activeOrder?.customerEmail}</span>
//                 </div>

//                 <div className="bg-blue-50/40 rounded-2xl p-4 border border-blue-100/40 shadow-sm shadow-blue-50/20">
//                   <p className="text-[10px] font-black text-blue-500 uppercase mb-1 tracking-widest">
//                     Query about {activeOrder?.cart.map(i => i.name).join(", ")}
//                   </p>
//                   <p className="text-sm text-slate-600 font-medium italic">"Asalam o Alaikum, is this available?"</p>
//                 </div>
//               </div>

//               <textarea
//                 className="w-full bg-slate-50/50 border-2 border-transparent rounded-2xl p-4 text-sm focus:bg-white focus:border-blue-500 outline-none min-h-[130px] transition-all resize-none placeholder:text-slate-300 font-medium"
//                 placeholder="Type your response here..."
//                 autoFocus
//                 value={replyMessage}
//                 onChange={e => setReplyMessage(e.target.value)}
//               />

//               <button
//                 onClick={sendReply}
//                 disabled={loading}
//                 className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 Send Message <Send size={14} />
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import { Mail, Reply, X, Send, MessageSquare, Clock, User } from "lucide-react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

export default function OrdersSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeOrder, setActiveOrder] = useState(null);
  const [replyMessage, setReplyMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState([]);

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Load orders when component mounts
  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/orders");
      setOrders(res.data || []);
    } catch (error) {
      console.error("Failed to fetch orders:", error);
      toast.error("Could not load orders. Please check your connection.");
    }
  };

  // Open reply modal for selected order
  const openModal = (order) => {
    setActiveOrder(order);
    setReplyMessage("");
    setIsOpen(true);
  };

  // Send admin reply to customer
  const sendReply = async () => {
    if (!replyMessage.trim()) {
      toast.error("Please write a reply message first");
      return;
    }

    setLoading(true);
    const toastId = toast.loading("Sending your reply...");

    try {
      await axios.post("http://localhost:5000/api/orders/reply", {
        orderId: activeOrder._id,
        message: replyMessage.trim(),
      });

      toast.success("Reply sent successfully!", { id: toastId });
      setIsOpen(false);
      setReplyMessage("");
      // Optional: refresh orders list if backend updates status
      // fetchOrders();
    } catch (error) {
      console.error("Reply failed:", error);
      toast.error(
        error.response?.data?.message || "Failed to send reply. Try again.",
        { id: toastId }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#FDFDFD] font-sans antialiased text-slate-900">
      <Toaster position="top-right" reverseOrder={false} />

      <main className="max-w-5xl mx-auto p-5 md:p-10">
        <div className="flex items-center justify-between mb-8 border-b border-slate-100 pb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-slate-900">
              Inbox
            </h2>
            <p className="text-slate-500 text-[11px] md:text-xs font-medium uppercase tracking-wider mt-1">
              {orders.length} Pending Inquiries
            </p>
          </div>
          <div className="h-9 w-9 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center border border-slate-200 font-bold text-xs shadow-sm">
            AR
          </div>
        </div>

        <div className="space-y-3">
          {orders.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              No pending inquiries at the moment.
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order._id}
                onClick={() => openModal(order)}
                className="group bg-white p-4 rounded-2xl flex items-center justify-between border border-slate-100 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="h-10 w-10 shrink-0 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <Mail size={18} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-sm md:text-base text-slate-800 truncate">
                      {order.customerEmail}
                    </h4>
                    <div className="flex flex-wrap items-center gap-2.5 mt-0.5">
                      <p className="text-[11px] font-bold text-blue-600 uppercase tracking-tight">
                        {order.cart.map((i) => i.name).join(", ")}
                      </p>
                      <span className="text-[10px] text-slate-400 flex items-center gap-1 font-medium bg-slate-50 px-1.5 py-0.5 rounded">
                        <Clock size={11} /> {new Date(order.createdAt).toLocaleString("en-PK", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </span>
                    </div>
                  </div>
                </div>

                <button className="bg-blue-600 text-white px-5 py-2 md:py-2.5 rounded-xl text-[11px] font-black uppercase tracking-wider shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95 flex items-center gap-2">
                  Reply <Reply size={14} strokeWidth={3} />
                </button>
              </div>
            ))
          )}
        </div>
      </main>

      {/* Reply Modal */}
      {isOpen && activeOrder && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px]">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-5 flex justify-between items-center bg-slate-50/30 border-b border-slate-50">
              <div className="flex items-center gap-2">
                <MessageSquare size={16} className="text-blue-600" />
                <h3 className="font-black text-slate-800 text-[11px] uppercase tracking-[0.2em]">
                  Quick Respond
                </h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="h-8 w-8 hover:bg-red-50 hover:text-red-500 rounded-full text-slate-400 transition-all flex items-center justify-center"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 md:p-8 space-y-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 px-3 py-2 bg-slate-100/50 rounded-xl border border-slate-200/60 w-fit">
                  <User size={12} className="text-slate-400" />
                  <span className="text-[12px] font-bold text-slate-600 truncate max-w-[220px] md:max-w-full">
                    To: {activeOrder.customerEmail}
                  </span>
                </div>

                <div className="bg-blue-50/40 rounded-2xl p-4 border border-blue-100/40 shadow-sm shadow-blue-50/20">
                  <p className="text-[10px] font-black text-blue-500 uppercase mb-1.5 tracking-widest">
                    Query about
                  </p>
                  <p className="text-sm font-semibold text-slate-700">
                    {activeOrder.cart.map((i) => i.name).join(", ")}
                  </p>
                  <p className="mt-2 text-sm text-slate-600 italic leading-relaxed">
                    "Asalam o Alaikum, is this available?"
                  </p>
                </div>
              </div>

              <textarea
                className="w-full bg-slate-50/50 border-2 border-transparent rounded-2xl p-4 text-sm focus:bg-white focus:border-blue-500 outline-none min-h-[140px] transition-all resize-none placeholder:text-slate-300 font-medium"
                placeholder="Write your professional response here..."
                autoFocus
                value={replyMessage}
                onChange={(e) => setReplyMessage(e.target.value)}
              />

              <button
                onClick={sendReply}
                disabled={loading || !replyMessage.trim()}
                className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : "Send Message"} <Send size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}