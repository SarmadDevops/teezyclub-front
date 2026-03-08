import React, { useState, useEffect } from "react";
import { Mail, Reply, X, Send, MessageSquare, Clock, User, CheckCircle } from "lucide-react";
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
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen]);

  // Load orders when component mounts
  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("https://teezy-club-backend.vercel.app/api/orders");
      setOrders(res.data || []);
    } catch (error) {
      console.error("Failed to fetch orders:", error);
      toast.error("Could not load orders.");
    }
  };

  const openModal = (order) => {
    // Agar pehle hi reply ho chuka hai to modal open nahi hoga
    if (order.isReplied) {
      toast.success("Message already sent to this customer.");
      return;
    }
    setActiveOrder(order);
    setReplyMessage("");
    setIsOpen(true);
  };

  const sendReply = async () => {
    if (!replyMessage.trim()) {
      toast.error("Please write a reply message first");
      return;
    }

    setLoading(true);
    const toastId = toast.loading("Sending your reply...");

    try {
      await axios.post("https://teezy-club-backend.vercel.app/api/orders/reply", {
        orderId: activeOrder._id,
        message: replyMessage.trim(),
      });

      // 🔥 Local state update: isReplied ko true kar dena
      setOrders((prev) =>
        prev.map((o) => (o._id === activeOrder._id ? { ...o, isReplied: true } : o))
      );

      toast.success("Reply sent successfully!", { id: toastId });
      setIsOpen(false);
      setReplyMessage("");
    } catch (error) {
      toast.error("Failed to send reply.", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#FDFDFD] font-sans antialiased text-slate-900 overflow-x-hidden">
      <Toaster position="top-right" reverseOrder={false} />

      <main className="w-full max-w-5xl mx-auto px-4 py-6 md:p-10">
        <div className="flex items-center justify-between mb-8 border-b border-slate-100 pb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-slate-900">Inbox</h2>
            <p className="text-slate-500 text-[11px] md:text-xs font-medium uppercase tracking-wider mt-1">
              {orders.filter(o => !o.isReplied).length} Active Inquiries
            </p>
          </div>
          <div className="h-9 w-9 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center border border-slate-200 font-bold text-xs shadow-sm">
            AR
          </div>
        </div>

        <div className="space-y-3">
          {orders.length === 0 ? (
            <div className="text-center py-12 text-slate-400">No pending inquiries.</div>
          ) : (
            orders.map((order) => (
              <div
                key={order._id}
                onClick={() => openModal(order)}
                className={`group p-4 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 border transition-all duration-300 cursor-pointer ${
                  order.isReplied 
                  ? "bg-slate-50/40 border-slate-100 opacity-60" 
                  : "bg-white border-slate-100 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/5"
                }`}
              >
                <div className="flex items-center gap-4 min-w-0 flex-1">
                  <div className={`h-10 w-10 shrink-0 rounded-xl flex items-center justify-center transition-all duration-300 ${
                    order.isReplied ? "bg-emerald-100 text-emerald-600" : "bg-slate-50 text-slate-400 group-hover:bg-blue-600 group-hover:text-white"
                  }`}>
                    {order.isReplied ? <CheckCircle size={18} /> : <Mail size={18} />}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-sm md:text-base text-slate-800 truncate">
                      {order.customerEmail}
                    </h4>
                    <div className="flex flex-wrap items-center gap-2.5 mt-0.5">
                      <p className={`text-[11px] font-bold uppercase tracking-tight ${order.isReplied ? 'text-slate-400' : 'text-blue-600'}`}>
                        {order.cart.map((i) => i.name).join(", ")}
                      </p>
                      <span className="text-[10px] text-slate-400 flex items-center gap-1 font-medium bg-slate-50 px-1.5 py-0.5 rounded">
                        <Clock size={11} /> {new Date(order.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>

                {order.isReplied ? (
                  <div className="w-full md:w-auto px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl text-[10px] font-black uppercase tracking-wider text-center flex items-center justify-center gap-2 border border-emerald-100">
                    Message Sent <CheckCircle size={12} />
                  </div>
                ) : (
                  <button className="w-full md:w-auto bg-blue-600 text-white px-5 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-wider shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95 flex items-center justify-center gap-2">
                    Reply <Reply size={14} strokeWidth={3} />
                  </button>
                )}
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
                <h3 className="font-black text-slate-800 text-[11px] uppercase tracking-[0.2em]">Quick Respond</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="h-8 w-8 hover:bg-red-50 hover:text-red-500 rounded-full text-slate-400 flex items-center justify-center"><X size={18} /></button>
            </div>

            <div className="p-6 md:p-8 space-y-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 px-3 py-2 bg-slate-100/50 rounded-xl border border-slate-200/60 w-fit">
                  <User size={12} className="text-slate-400" />
                  <span className="text-[12px] font-bold text-slate-600 truncate max-w-[220px]">To: {activeOrder.customerEmail}</span>
                </div>
                <div className="bg-blue-50/40 rounded-2xl p-4 border border-blue-100/40">
                  <p className="text-[10px] font-black text-blue-500 uppercase mb-1.5 tracking-widest">Query about</p>
                  <p className="text-sm font-semibold text-slate-700">{activeOrder.cart.map((i) => i.name).join(", ")}</p>
                </div>
              </div>

              <textarea
                className="w-full bg-slate-50/50 border-2 border-transparent rounded-2xl p-4 text-sm focus:bg-white focus:border-blue-500 outline-none min-h-[140px] transition-all resize-none font-medium"
                placeholder="Write your professional response here..."
                autoFocus
                value={replyMessage}
                onChange={(e) => setReplyMessage(e.target.value)}
              />

              <button
                onClick={sendReply}
                disabled={loading || !replyMessage.trim()}
                className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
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