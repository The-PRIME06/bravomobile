import React, { useState } from 'react';
import {
  Package,
  ShoppingBag,
  Plus,
  Trash2,
  LogOut,
  CheckCircle,
  X,
} from 'lucide-react';
import { CATEGORIES } from '../data/initialProducts';
import defaultImg from '../assets/images/case-silicone.png';

export default function AdminPage({
  products,
  orders,
  onAddProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
  onLogout,
}) {
  const [activeTab, setActiveTab] = useState('products');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Add Product Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState('cases');
  const [price, setPrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [colorsInput, setColorsInput] = useState('Qora:#0F172A, Oq:#FFFFFF');
  const [modelsInput, setModelsInput] = useState('iPhone 15 Pro:10, iPhone 16 Pro Max:8');
  const [description, setDescription] = useState('');

  const handleCreateProduct = (e) => {
    e.preventDefault();
    if (!name || !price) return;

    const parsedColors = colorsInput.split(',').map((c) => {
      const [cName, hex] = c.trim().split(':');
      return { name: cName?.trim() || 'Standart', hex: hex?.trim() || '#0F172A' };
    });

    const parsedModels = modelsInput.split(',').map((m) => {
      const [model, stock] = m.trim().split(':');
      return { model: model?.trim() || 'Universal', stock: Number(stock) || 5 };
    });

    const newProduct = {
      id: 'prod-' + Date.now(),
      name,
      category,
      price: Number(price),
      image: imageUrl.trim() || defaultImg,
      colors: parsedColors,
      compatibleModels: parsedModels,
      specs: ['Yuqori sifatli material', 'Bravo Mobile kafolati'],
      description: description || "Do'konimizning yangi va sifatli aksessuari.",
    };

    onAddProduct(newProduct);
    setIsModalOpen(false);
    setName('');
    setPrice('');
    setImageUrl('');
    setDescription('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">Admin Boshqaruv Paneli</h1>
          <p className="text-sm text-slate-500">
            Mahsulotlar, telefon modellari qoldig'i va buyurtmalarni boshqarish
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold transition"
          >
            <Plus className="w-4 h-4" />
            <span>Yangi mahsulot</span>
          </button>
          <button
            onClick={onLogout}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Chiqish</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        <button
          onClick={() => setActiveTab('products')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
            activeTab === 'products'
              ? 'bg-[#0F172A] text-white'
              : 'bg-white border border-slate-200 text-slate-600'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Mahsulotlar ({products.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
            activeTab === 'orders'
              ? 'bg-[#0F172A] text-white'
              : 'bg-white border border-slate-200 text-slate-600'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Buyurtmalar ({orders.length})</span>
        </button>
      </div>

      {/* Products Table */}
      {activeTab === 'products' ? (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-bold text-slate-500 uppercase">
                <th className="py-3.5 px-4">Mahsulot</th>
                <th className="py-3.5 px-4">Kategoriya</th>
                <th className="py-3.5 px-4">Narxi</th>
                <th className="py-3.5 px-4">Mos modellar & Qoldiq</th>
                <th className="py-3.5 px-4 text-right">Amal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-4 flex items-center gap-3">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-11 h-11 rounded-lg object-cover border border-slate-200"
                    />
                    <span className="font-semibold text-[#0F172A]">{p.name}</span>
                  </td>
                  <td className="py-3.5 px-4 capitalize text-slate-600">{p.category}</td>
                  <td className="py-3.5 px-4 font-bold text-[#0F172A]">
                    {p.price.toLocaleString()} so'm
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap gap-1.5">
                      {p.compatibleModels.map((m, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-blue-50 text-[#2563EB] text-xs font-medium"
                        >
                          {m.model}: <b>{m.stock}</b>
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => onDeleteProduct(p.id)}
                      className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                      title="O'chirish"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        /* Orders Table */
        <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
          {orders.length === 0 ? (
            <div className="p-12 text-center text-slate-500 text-sm">
              Hozircha yangi buyurtmalar yo'q.
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-bold text-slate-500 uppercase">
                  <th className="py-3.5 px-4">Mijoz</th>
                  <th className="py-3.5 px-4">Buyurtma tarkibi</th>
                  <th className="py-3.5 px-4">Jami summa</th>
                  <th className="py-3.5 px-4">Holati</th>
                  <th className="py-3.5 px-4 text-right">Tasdiqlash</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td className="py-3.5 px-4">
                      <p className="font-bold text-[#0F172A]">{order.customerName}</p>
                      <p className="text-xs text-slate-500">{order.phone}</p>
                    </td>
                    <td className="py-3.5 px-4 space-y-1">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="text-xs text-slate-700">
                          • {item.name} (<b>{item.selectedModel}</b>, {item.selectedColor}) × {item.quantity}
                        </div>
                      ))}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#2563EB]">
                      {order.totalAmount.toLocaleString()} so'm
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          order.status === 'Completed'
                            ? 'bg-emerald-50 text-[#10B981]'
                            : 'bg-amber-50 text-amber-600'
                        }`}
                      >
                        {order.status === 'Completed' ? 'Bajarildi' : 'Yangi'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {order.status !== 'Completed' && (
                        <button
                          onClick={() => onUpdateOrderStatus(order.id, 'Completed')}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-50 text-[#10B981] hover:bg-emerald-100 text-xs font-semibold"
                        >
                          <CheckCircle className="w-3.5 h-3.5" /> Yakunlash
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Add Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-[#0F172A]">Yangi mahsulot qo'shish</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Mahsulot nomi</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Masalan: Clear MagSafe Case"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Kategoriya</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Narxi (so'm)</label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="90000"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Mos modellar va soni (Model:Soni vergul bilan)
                </label>
                <input
                  type="text"
                  required
                  value={modelsInput}
                  onChange={(e) => setModelsInput(e.target.value)}
                  placeholder="iPhone 13:12, iPhone 14 Pro:5, Samsung S24:8"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Ranglar (Nomi:#HEX vergul bilan)
                </label>
                <input
                  type="text"
                  value={colorsInput}
                  onChange={(e) => setColorsInput(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Rasm URL (bo'sh qoldirilsa standart rasm qo'yiladi)
                </label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#2563EB] text-white text-sm font-semibold"
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
