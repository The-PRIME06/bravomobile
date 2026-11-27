import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  ShoppingCart,
  Heart,
  Smartphone,
  Shield,
} from 'lucide-react';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage({
  products,
  wishlist,
  onToggleWishlist,
  onAddToCart,
}) {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  const [selectedModelObj, setSelectedModelObj] = useState(null);
  const [selectedColor, setSelectedColor] = useState('');

  useEffect(() => {
    if (product) {
      const firstAvailable =
        product.compatibleModels.find((m) => m.stock > 0) || product.compatibleModels[0];
      setSelectedModelObj(firstAvailable);
      setSelectedColor(product.colors[0]?.name || 'Standart');
    }
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
        <p className="text-xl font-bold">Mahsulot topilmadi</p>
        <Link to="/" className="text-[#2563EB] font-medium hover:underline">
          Asosiy sahifaga qaytish
        </Link>
      </div>
    );
  }

  const currentStock = selectedModelObj ? selectedModelObj.stock : 0;
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAdd = () => {
    if (!selectedModelObj || currentStock <= 0) return;
    onAddToCart(product, selectedModelObj.model, selectedColor);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Back link */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#2563EB] transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Katalogga qaytish</span>
      </Link>

      {/* Main Product Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Image */}
        <div className="lg:col-span-5">
          <div className="aspect-square rounded-2xl bg-[#F8FAFC] border border-slate-100 overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Info & Model Compatibility */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-4">
              <span className="px-3 py-1 rounded-lg bg-blue-50 text-[#2563EB] text-xs font-semibold uppercase tracking-wider">
                {product.category}
              </span>

              {currentStock > 0 ? (
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#10B981]">
                  <CheckCircle2 className="w-4 h-4" />
                  Omborda bor: {currentStock} dona
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-rose-500">
                  <XCircle className="w-4 h-4" />
                  Bu model uchun tugagan
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
              {product.name}
            </h1>
            <p className="text-slate-600 text-sm leading-relaxed">{product.description}</p>
          </div>

          <div className="text-3xl font-extrabold text-[#0F172A]">
            {product.price.toLocaleString()} <span className="text-base font-medium text-slate-500">so'm</span>
          </div>

          {/* Phone Model Compatibility Selector (Core Feature) */}
          <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-[#2563EB]" />
                Qaysi telefon modellari uchun bor:
              </span>
              <span className="text-xs text-slate-500">Modelni tanlang</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {product.compatibleModels.map((item, idx) => {
                const isSelected = selectedModelObj?.model === item.model;
                const available = item.stock > 0;
                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedModelObj(item)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition flex items-center gap-2 ${
                      isSelected
                        ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-sm'
                        : available
                        ? 'bg-white text-slate-700 border-slate-200 hover:border-[#2563EB]'
                        : 'bg-slate-100 text-slate-400 border-slate-200 line-through'
                    }`}
                  >
                    <span>{item.model}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : available
                          ? 'bg-emerald-50 text-[#10B981]'
                          : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {item.stock} ta
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color Selector */}
          <div className="space-y-2.5">
            <span className="text-sm font-bold text-[#0F172A]">
              Rang: <span className="font-medium text-slate-600">{selectedColor}</span>
            </span>
            <div className="flex flex-wrap gap-2.5">
              {product.colors.map((c, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedColor(c.name)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition ${
                    selectedColor === c.name
                      ? 'border-[#2563EB] bg-blue-50/50 text-[#0F172A]'
                      : 'border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full border border-slate-300"
                    style={{ backgroundColor: c.hex }}
                  />
                  <span>{c.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              disabled={currentStock <= 0}
              onClick={handleAdd}
              className="flex-1 py-3.5 px-6 rounded-xl bg-[#2563EB] hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-semibold text-sm flex items-center justify-center gap-2 transition shadow-sm"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>
                {currentStock > 0
                  ? `Savatchaga qo'shish (${selectedModelObj?.model})`
                  : 'Ushbu model sotuvda yo‘q'}
              </span>
            </button>

            <button
              onClick={() => onToggleWishlist(product.id)}
              className={`p-3.5 rounded-xl border transition ${
                wishlist.includes(product.id)
                  ? 'bg-rose-50 border-rose-200 text-rose-500'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Heart
                className={`w-5 h-5 ${wishlist.includes(product.id) ? 'fill-rose-500' : ''}`}
              />
            </button>
          </div>

          {/* Specs */}
          <div className="pt-4 border-t border-slate-100 space-y-2">
            <h3 className="text-sm font-bold text-[#0F172A] flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-[#2563EB]" /> Texnik xususiyatlari:
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
              {product.specs.map((spec, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="space-y-5">
          <h2 className="text-xl font-bold text-[#0F172A]">O'xshash aksessuarlar</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                isWishlisted={wishlist.includes(item.id)}
                onToggleWishlist={onToggleWishlist}
                onQuickAdd={(prod) =>
                  onAddToCart(
                    prod,
                    prod.compatibleModels[0]?.model || 'Standart',
                    prod.colors[0]?.name || 'Standart'
                  )
                }
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
