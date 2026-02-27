import React, { useState, useEffect } from "react";
import { Package, Edit3, Plus, X, Trash2, LayoutGrid, Search } from "lucide-react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

export default function TrackSuitInventory() {
  const [stockData, setStockData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState(""); // Search functional banane ke liye
  const [formData, setFormData] = useState({
    name: "",
    collection: "",
    price: "",
    S: 0,
    M: 0,
    L: 0,
    XL: 0
  });

  // Fetch stock on component mount
  useEffect(() => {
    fetchStock();
  }, []);

  const fetchStock = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/stock");
      setStockData(res.data);
    } catch (error) {
      console.error("Error fetching stock:", error);
      toast.error("error!");
    }
  };

  // Open modal for Add or Edit
  const openModal = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        name: item.name,
        collection: item.season,
        price: item.price,
        ...item.sizes
      });
    } else {
      setEditingItem(null);
      setFormData({ name: "", collection: "", price: "", S: 0, M: 0, L: 0, XL: 0 });
    }
    setIsModalOpen(true);
  };

  // Save new or edited item
  const handleSave = async (e) => {
    e.preventDefault();

    // 1. Validation: Duplicate Check (Name + Collection)
    const isDuplicate = stockData.some(
      (item) =>
        item.name.toLowerCase().trim() === formData.name.toLowerCase().trim() &&
        item.season.toLowerCase().trim() === formData.collection.toLowerCase().trim() &&
        item._id !== editingItem?._id
    );

    if (isDuplicate) {
      toast.error("can't add duplicate stock in store!", {
        icon: '🚫',
        duration: 3000
      });
      return;
    }

    const payload = {
      name: formData.name,
      season: formData.collection,
      price: Number(formData.price),
      sizes: {
        S: formData.S,
        M: formData.M,
        L: formData.L,
        XL: formData.XL
      }
    };

    // Toaster promise logic
    const savePromise = editingItem
      ? axios.put(`http://localhost:5000/api/stock/${editingItem._id}`, payload)
      : axios.post("http://localhost:5000/api/stock", payload);

    toast.promise(savePromise, {
      loading: 'Saving item...',
      success: <b>{editingItem ? 'Item Updated!' : 'Item Added!'}</b>,
      error: <b>Nahi save ho saka. Check API.</b>,
    });

    try {
      await savePromise;
      fetchStock();
      setIsModalOpen(false);
    } catch (error) {
      console.error("Error saving stock:", error);
    }
  };

  // Delete stock item
  const deleteItem = async (id) => {
    if (!window.confirm("are you sure you want to delete this item?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/stock/${id}`);
      toast.success("Item successfully deleted!", { icon: '🗑️' });
      fetchStock();
    } catch (error) {
      console.error("Error deleting stock:", error);
      toast.error("can't delete!");
    }
  };

  // Filtered Data based on Search
  const filteredData = stockData.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.season.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8 font-sans text-slate-600">
      {/* Toast Notifications Container */}
      <Toaster position="top-right" reverseOrder={false} />

      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6 bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
              <LayoutGrid size={20} />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 leading-tight">Inventory</h1>
              <p className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">Teezy Club Store</p>
            </div>
          </div>
          
          <button 
            onClick={() => openModal()}
            className="bg-slate-900 text-white px-4 py-2.5 rounded-xl font-semibold text-[12px] flex items-center gap-2 hover:bg-indigo-600 transition-all active:scale-95 shadow-sm"
          >
            <Plus size={16} /> NEW ITEM
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="Search products or collections..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 ring-indigo-500/5 focus:border-indigo-500 transition-all"
          />
        </div>

        {/* Stock List */}
        <div className="space-y-2">
          {filteredData.length > 0 ? (
            filteredData.map((item) => (
              <div key={item._id} className="group bg-white border border-slate-200/80 rounded-xl p-3 flex items-center justify-between hover:border-indigo-200 hover:shadow-sm transition-all">
                
                {/* Product Info */}
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-11 h-11 bg-slate-50 text-slate-400 rounded-lg flex items-center justify-center border border-slate-100 group-hover:bg-indigo-50 group-hover:text-indigo-500 transition-colors">
                    <Package size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-800">{item.name}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] font-semibold text-indigo-600">{item.season}</span>
                      <span className="text-[10px] text-slate-300">•</span>
                      <span className="text-[10px] font-bold text-slate-500">Rs. {item.price}</span>
                    </div>
                  </div>
                </div>

                {/* Sizes */}
                <div className="flex items-center gap-1.5 mr-6">
                  {Object.entries(item.sizes).map(([label, qty]) => (
                    <div key={label} className={`flex flex-col items-center justify-center w-9 h-10 rounded-lg border transition-all ${qty === 0 ? 'bg-rose-50 border-rose-100 text-rose-500' : 'bg-slate-50 border-slate-100 text-slate-600'}`}>
                      <span className="text-[8px] font-bold uppercase opacity-50">{label}</span>
                      <span className="text-[11px] font-bold">{qty}</span>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-1 border-l border-slate-100 pl-4">
                  <button onClick={() => openModal(item)} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
                    <Edit3 size={16} />
                  </button>
                  <button onClick={() => deleteItem(item._id)} className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-10 bg-white rounded-xl border border-dashed border-slate-300 text-slate-400 text-sm">
              Koi item nahi mila.
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden border border-slate-200">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-tight">
                {editingItem ? 'Edit Product' : 'Add Product'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-rose-500 transition-colors">
                <X size={18} />
              </button>
            </div>
            
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Product Name</label>
                <input required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:border-indigo-500 outline-none transition-all" 
                  value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Collection</label>
                  <input required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-indigo-500" 
                    value={formData.collection} onChange={e => setFormData({...formData, collection: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Price</label>
                  <input required type="number" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-indigo-500" 
                    value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {['S', 'M', 'L', 'XL'].map(sz => (
                  <div key={sz} className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 block text-center uppercase">{sz}</label>
                    <input type="number" className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 text-center text-sm font-bold outline-none focus:border-indigo-500" 
                      value={formData[sz]} onChange={e => setFormData({...formData, [sz]: parseInt(e.target.value) || 0})} />
                  </div>
                ))}
              </div>

              <button type="submit" className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold text-[12px] tracking-wide hover:bg-indigo-600 transition-all mt-2 shadow-sm">
                {editingItem ? 'UPDATE PRODUCT' : 'ADD PRODUCT'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}