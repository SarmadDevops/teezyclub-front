import React, { useState } from "react";
import { Sparkles, UploadCloud, X } from "lucide-react";
import axios from "axios";

export default function PostArticleSection({ setProducts }) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [details, setDetails] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file); // actual file to send
      setSelectedImage(URL.createObjectURL(file)); // preview only
    }
  };

  // const handlePublish = async () => {
  //   if (!title || !selectedFile) {
  //     alert("Title & image required");
  //     return;
  //   }

  //   const formData = new FormData();
  //   formData.append("title", title);
  //   formData.append("price", price);
  //   formData.append("details", details);
  //   formData.append("image", selectedFile);

  //   try {
  //     setLoading(true);
  //     const res = await axios.post("http://localhost:5000/api/articles", formData);

  //     alert(res.data.message);

  //     // Reset form
  //     setTitle("");
  //     setPrice("");
  //     setDetails("");
  //     setSelectedFile(null);
  //     setSelectedImage(null);

  //     // Update products in parent state
  //     setProducts(prev => [...prev, res.data.article]);

  //   } catch (err) {
  //     console.error(err);
  //     alert("Failed to publish article");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handlePublish = async () => {
  if (!title || !selectedFile) {
    alert("Title & image required");
    return;
  }

  const formData = new FormData();
  formData.append("title", title);
  formData.append("price", price);
  formData.append("details", details);
  formData.append("image", selectedFile);

  try {
    setLoading(true); // disable publish button

    const res = await axios.post("http://localhost:5000/api/articles", formData);

    // ✅ Reset all fields immediately after successful publish
    setTitle("");
    setPrice("");
    setDetails("");
    setSelectedFile(null);
    setSelectedImage(null);

    // Update parent products state
    setProducts(prev => [...prev, res.data.article]);

    // Show success message
    alert(res.data.message);

  } catch (err) {
    console.error(err);
    alert("Failed to publish article");
  } finally {
    setLoading(false); // re-enable button
  }
};
  return (
    <div className="w-full min-h-screen bg-[#FBFBFE] p-4 md:p-10 font-sans">
      <div className="bg-slate-50/50 px-8 py-10 border-b border-slate-100">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-100">
            <Sparkles size={20} className="text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              Post New Article
            </h2>
            <p className="text-slate-500 text-xs font-medium">
              Create and publish your next drop.
            </p>
          </div>
        </div>
      </div>

      <div className="p-8 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-2">
              <label className="text-[11px] uppercase font-bold text-slate-700 ml-1 tracking-widest">
                Article Title
              </label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all placeholder:text-slate-300"
                placeholder="e.g. Essential Oversized Hoodie"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[11px] uppercase font-bold text-slate-700 ml-1 tracking-widest">
                Retail Price (PKR)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">
                  Rs.
                </span>
                <input
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-sm font-bold text-slate-800 outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all"
                  placeholder="3499"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] uppercase font-bold text-slate-700 ml-1 tracking-widest">
                Product Story & Details
              </label>
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-4 text-sm font-medium text-slate-800 outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all h-32 resize-none placeholder:text-slate-300 leading-relaxed"
                placeholder="Describe the fabric, fit, and style..."
              />
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col">
            <label className="text-[11px] uppercase font-bold text-slate-700 ml-1 tracking-widest mb-3">
              Cover Visual
            </label>

            <div className="relative flex-1 min-h-[260px]">
              {!selectedImage ? (
                <label className="group h-full w-full border-2 border-dashed border-slate-200 rounded-[2.5rem] bg-slate-50/50 hover:bg-white hover:border-blue-400 transition-all flex flex-col items-center justify-center p-6 cursor-pointer">
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                  <div className="h-14 w-14 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 border border-slate-100">
                    <UploadCloud size={20} className="text-blue-600" />
                  </div>
                  <p className="text-[11px] font-bold text-slate-700">Select Shot</p>
                  <p className="text-[9px] text-slate-400 mt-1 uppercase font-bold tracking-tighter">
                    PNG, JPG up to 10MB
                  </p>
                </label>
              ) : (
                <div className="relative h-full w-full rounded-[2.5rem] overflow-hidden border border-slate-200 shadow-inner bg-slate-50">
                  <img
                    src={selectedImage}
                    alt="Preview"
                    className="h-full w-full object-contain p-2"
                  />
                  <button
                    onClick={() => {
                      setSelectedFile(null);
                      setSelectedImage(null);
                    }}
                    className="absolute top-4 right-4 bg-white/90 text-red-500 p-2 rounded-full shadow-lg hover:bg-red-500 hover:text-white transition-all active:scale-90"
                  >
                    <X size={14} strokeWidth={3} />
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={handlePublish}
              disabled={loading}
              className="w-full mt-8 py-4 bg-slate-900 hover:bg-blue-600 text-white rounded-xl font-bold text-[11px] uppercase tracking-[0.2em] transition-all active:scale-95 shadow-xl shadow-slate-200 hover:shadow-blue-200 flex items-center justify-center gap-2"
            >
              {loading ? "Publishing..." : "Publish Drop"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}