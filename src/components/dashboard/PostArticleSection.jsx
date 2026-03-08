import React, { useState } from "react";
import { Sparkles, UploadCloud, X } from "lucide-react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

export default function PostArticleSection({ setProducts }) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [oldPrice, setOldPrice] = useState("");
  const [details, setDetails] = useState("");
  const [rating, setRating] = useState("");
  const [ratingCount, setRatingCount] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [discount, setDiscount] = useState("");
const [color, setColor] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setSelectedImage(URL.createObjectURL(file));
    }
  };

  const handlePublish = async () => {
    if (!title || !price || !selectedFile) {
      toast.error("Title, price & image required ❌");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("price", Number(price));
    formData.append("oldPrice", Number(oldPrice));
    formData.append("description", details);
    formData.append("rating", Number(rating));
    formData.append("color", color); // send single color
    formData.append("ratingCount", Number(ratingCount));
    formData.append("image", selectedFile);
formData.append("discount", discount);
    try {
      setLoading(true);

      const res = await axios.post("https://teezy-club-backend.vercel.app/api/articles", formData);

      // ✅ Add new product to parent state immediately
      const product = res.data.product;
      setProducts(prev => [
        ...prev,
        {
          ...product,
          image: product.image || product.imageUrl, // fallback for image
        },
      ]);

      // Reset form
      setTitle("");
      setPrice("");
      setOldPrice("");
      setColor("");
      setDetails("");
      setRating("");
      setRatingCount("");
      setSelectedFile(null);
      setSelectedImage(null);
setDiscount("");
      toast.success("Article published & product added 🚀");
    } catch (err) {
      console.error(err);
      toast.error("Failed to publish article ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#FBFBFE] p-4 md:p-10 font-sans">
      <Toaster position="top-right" />

      <div className="bg-slate-50/50 px-8 py-10 border-b border-slate-100">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-100">
            <Sparkles size={20} className="text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Post New Article</h2>
            <p className="text-slate-500 text-xs font-medium">Create and publish your next drop.</p>
          </div>
        </div>
      </div>

      <div className="p-8 md:p-12 grid grid-cols-1 lg:grid-cols-5 gap-12">
        <div className="lg:col-span-3 space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700">Article Title</label>
            <input value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm" placeholder="e.g. Essential Oversized Hoodie" />
          </div>
          <div className="space-y-2">
  <label className="text-xs font-bold text-slate-700">Color</label>
  <input
    type="text"
    value={color}
    onChange={e => setColor(e.target.value)}
    placeholder="Enter product color e.g. Red"
    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
  />
</div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700">Retail Price (PKR)</label>
            <input type="number" value={price} onChange={e => setPrice(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm" placeholder="3499" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700">Old Price (PKR)</label>
            <input type="number" value={oldPrice} onChange={e => setOldPrice(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm" placeholder="4499" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700">Rating</label>
            <input type="number" step="0.1" value={rating} onChange={e => setRating(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm" placeholder="4.8" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700">Rating Count</label>
            <input type="number" value={ratingCount} onChange={e => setRatingCount(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm" placeholder="12" />
          </div>

<div className="space-y-2">
  <label className="text-xs font-bold text-slate-700">Discount (Optional)</label>
  <input
    type="text"
    value={discount}
    onChange={e => setDiscount(e.target.value)}
    placeholder="10% off or Sale"
    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
  />
</div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700">Product Description</label>
            <textarea value={details} onChange={e => setDetails(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-sm h-28 resize-none" placeholder="Describe the fabric, fit, and style..." />
          </div>

        </div>

        <div className="lg:col-span-2 flex flex-col">
          <label className="text-xs font-bold text-slate-700 mb-3">Cover Image</label>
          <div className="relative flex-1 min-h-[260px]">
            {!selectedImage ? (
              <label className="h-full w-full border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50 flex flex-col items-center justify-center p-6 cursor-pointer">
                <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                <UploadCloud size={24} className="text-blue-600 mb-3" />
                <p className="text-xs font-bold">Select Image</p>
              </label>
            ) : (
              <div className="relative h-full w-full rounded-3xl overflow-hidden border border-slate-200">
                <img src={selectedImage} alt="Preview" className="h-full w-full object-contain p-2" />
                <button onClick={() => { setSelectedFile(null); setSelectedImage(null); }} className="absolute top-3 right-3 bg-white text-red-500 p-2 rounded-full shadow">
                  <X size={14} />
                </button>
              </div>
            )}
          </div>

          <button onClick={handlePublish} disabled={loading} className="w-full mt-8 py-4 bg-slate-900 hover:bg-blue-600 text-white rounded-xl font-bold text-xs uppercase tracking-wider transition">
            {loading ? "Publishing..." : "Publish Drop"}
          </button>
        </div>
      </div>
    </div>
  );
}