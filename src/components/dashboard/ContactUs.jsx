import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Eye,
  Trash2,
  Search,
  X,
  Mail,
  Send,
  Inbox,
  Clock,
  CheckCircle,
} from "lucide-react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

const ContactUs = () => {
  const [messages, setMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [isReplying, setIsReplying] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const res = await axios.get("https://teezy-club-backend.vercel.app/api/contacts");
      setMessages(res.data.data || res.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load messages ❌");
    } finally {
      setLoading(false);
    }
  };

  const deleteMessage = async (id) => {
    if (!window.confirm("Are you sure you want to delete this message?"))
      return;

    try {
      await axios.delete(`https://teezy-club-backend.vercel.app/api/contacts/${id}`);
      setMessages((prev) => prev.filter((msg) => msg._id !== id));
      toast.success("Message deleted 🗑️");
    } catch (error) {
      console.error(error);
      toast.error("Delete failed ❌");
    }
  };

  const handleSendReply = async (id) => {
    if (!replyText.trim()) {
      toast.error("Please type a reply first!");
      return;
    }

    try {
      await axios.post(
        `https://teezy-club-backend.vercel.app/api/contacts/${id}/reply`,
        { replyMessage: replyText }
      );

      // ✅ FIXED STATE UPDATE (NO EXTRA BRACKET)
      setMessages((prev) =>
        prev.map((m) =>
          m._id === id ? { ...m, replied: true } : m
        )
      );

      toast.success("Reply sent successfully ✉️");

      setReplyText("");
      setIsReplying(false);
      setSelectedMessage(null);
    } catch (error) {
      console.error(error);
      toast.error("Reply failed ❌");
    }
  };

  const filteredMessages = messages.filter(
    (msg) =>
      msg.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.subject?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-[#F8FAFC] min-h-screen">
      {/* ✅ Toaster */}
      <Toaster position="top-right" />

      {/* Header */}
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
        <h2 className="text-2xl font-bold text-slate-800">
          Inbound Messages
        </h2>

        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 border rounded-xl text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500 uppercase text-xs">
            <tr>
              <th className="p-4 text-left">Sender</th>
              <th className="p-4 text-left">Subject</th>
              <th className="p-4 text-center">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="4" className="p-10 text-center text-slate-400">
                  Loading...
                </td>
              </tr>
            ) : filteredMessages.length > 0 ? (
              filteredMessages.map((msg) => (
                <tr key={msg._id} className="border-t">
                  <td className="p-4">
                    <div>
                      <p className="font-semibold">{msg.fullName}</p>
                      <p className="text-xs text-slate-400">
                        {msg.email}
                      </p>
                    </div>
                  </td>

                  <td className="p-4">{msg.subject}</td>

                  <td className="p-4 text-center">
                    {msg.replied ? (
                      <span className="text-emerald-600 text-xs font-bold">
                        <CheckCircle size={14} className="inline mr-1" />
                        REPLIED
                      </span>
                    ) : (
                      <span className="text-amber-600 text-xs font-bold">
                        <Clock size={14} className="inline mr-1" />
                        PENDING
                      </span>
                    )}
                  </td>

                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => setSelectedMessage(msg)}
                      className="p-2 bg-indigo-50 rounded-lg"
                    >
                      <Eye size={16} />
                    </button>

                    <button
                      onClick={() => deleteMessage(msg._id)}
                      className="p-2 bg-red-50 rounded-lg"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="p-10 text-center text-slate-400">
                  <Inbox size={40} className="mx-auto mb-2 opacity-30" />
                  No messages found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedMessage && (
          <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-lg"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg">
                  {selectedMessage.fullName}
                </h3>
                <button onClick={() => setSelectedMessage(null)}>
                  <X size={18} />
                </button>
              </div>

              <p className="mb-4 text-sm text-slate-600">
                {selectedMessage.message}
              </p>

              {!isReplying ? (
                <button
                  onClick={() => setIsReplying(true)}
                  className="w-full bg-slate-900 text-white py-2 rounded-lg flex items-center justify-center gap-2"
                >
                  <Mail size={16} />
                  Compose Reply
                </button>
              ) : (
                <>
                  <textarea
                    rows="4"
                    className="w-full border rounded-lg p-3 mb-3 text-sm"
                    placeholder="Write your reply..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                  />

                  <div className="flex gap-2">
                    <button
                      onClick={() => setIsReplying(false)}
                      className="flex-1 border py-2 rounded-lg text-sm"
                    >
                      Cancel
                    </button>

                    <button
                      onClick={() =>
                        handleSendReply(selectedMessage._id)
                      }
                      className="flex-1 bg-emerald-500 text-white py-2 rounded-lg text-sm flex justify-center items-center gap-1"
                    >
                      <Send size={14} />
                      Send
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ContactUs;