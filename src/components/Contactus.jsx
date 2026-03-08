import React, { useState } from "react";
import { Mail, Phone, MessageCircle } from "lucide-react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "Order Status",
    orderNumber: "",
    message: "",
    date: new Date().toISOString().slice(0, 10),
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = "Full Name is required";

    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(formData.email))
      newErrors.email = "Invalid email format";

    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^\+?[0-9\s-]{7,15}$/.test(formData.phone))
      newErrors.phone = "Invalid phone number";

    if (!formData.message.trim()) newErrors.message = "Message cannot be empty";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      toast.error("Please fix the form errors");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("https://teezy-club-backend.vercel.app/api/contacts", formData);

      toast.success(res.data.message || "Inquiry sent successfully!");

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        subject: "Order Status",
        orderNumber: "",
        message: "",
        date: new Date().toISOString().slice(0, 10),
      });
      setErrors({});
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white py-20 px-4 relative">
      {/* Toaster */}
      <Toaster position="top-right" reverseOrder={false} toastOptions={{ duration: 4000 }} />

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6">
            Get in <span className="italic font-serif">touch.</span>
          </h1>
        </div>

        <div className="bg-slate-50 rounded-[2rem] p-8 md:p-12 shadow-sm">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField
              label="Full Name"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              error={errors.fullName}
            />
            <InputField
              label="Email Address"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
            />
            <InputField
              label="Phone Number"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              error={errors.phone}
            />
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase">Subject</label>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full border px-4 py-3 rounded-xl"
              >
                <option>Order Status</option>
                <option>Return & Exchange</option>
                <option>Product Inquiry</option>
                <option>Payment Issues</option>
                <option>General Message</option>
              </select>
            </div>
            <InputField
              label="Order Number (optional)"
              name="orderNumber"
              value={formData.orderNumber}
              onChange={handleChange}
            />
            <InputField
              label="Date"
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />

            <div className="md:col-span-2 space-y-2">
              <label className="text-xs font-bold uppercase">Your Message</label>
              <textarea
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                className="w-full border px-4 py-3 rounded-xl resize-none"
              />
              {errors.message && <p className="text-red-500 text-sm">{errors.message}</p>}
            </div>

            <div className="md:col-span-2 pt-4">
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-4 rounded-xl font-bold uppercase tracking-wide ${
                  loading ? "bg-gray-400 cursor-not-allowed" : "bg-slate-900 text-white hover:bg-slate-800"
                }`}
              >
                {loading ? "Sending..." : "Send Inquiry"}
              </button>
            </div>
          </form>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <ContactLink icon={<Mail size={18} />} title="Email Us" detail="support@brand.com" />
          <ContactLink icon={<Phone size={18} />} title="Call Us" detail="+92 300 1234567" />
          <ContactLink icon={<MessageCircle size={18} />} title="WhatsApp" detail="Available 24/7" />
        </div>
      </div>
    </div>
  );
};

const InputField = ({ label, name, type = "text", value, onChange, error }) => (
  <div className="space-y-2">
    <label className="text-xs font-bold uppercase">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      className="w-full border px-4 py-3 rounded-xl"
    />
    {error && <p className="text-red-500 text-sm">{error}</p>}
  </div>
);

const ContactLink = ({ icon, title, detail }) => (
  <div>
    <div className="mb-2 flex justify-center">{icon}</div>
    <h3 className="font-bold">{title}</h3>
    <p className="text-slate-600">{detail}</p>
  </div>
);

export default ContactUs;