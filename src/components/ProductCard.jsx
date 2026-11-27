import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, CheckCircle2, XCircle } from 'lucide-react';

export default function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onQuickAdd,
}) {
  const totalStock = product.compatibleModels.reduce((sum, item) => sum + item.stock, 0);
  const inStock = totalStock > 0;

  return (
    <div className="group bg-white rounded-xl border border-slate-200/90 overflow-hidden hover:shadow-md hover:border-blue-200 transition flex flex-col">
      {/* Image */}
      <div className="relative aspect-square bg-[#F8FAFC] overflow-hidden">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
        </Link>

        {/* Stock Badge */}
        <div className="absolute top-3 left-3">
          {inStock ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-[#10B981] border border-emerald-200 text-xs font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Sotuvda ({totalStock})
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-600 border border-rose-200 text-xs font-semibold">
              <XCircle className="w-3.5 h-3.5" />
              Tugagan
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={() => onToggleWishlist(product.id)}
          className={`absolute top-3 right-3 w-8 h-8 rounded-lg flex items-center justify-center border transition ${
            isWishlisted
              ? 'bg-rose-50 border-rose-200 text-rose-500'
              : 'bg-white/90 border-slate-200 text-slate-500 hover:text-rose-500'
          }`}
          title="Sevimlilarga qo'shish"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <Link
            to={`/product/${product.id}`}
            className="font-semibold text-[#0F172A] hover:text-[#2563EB] transition line-clamp-2 text-sm sm:text-base"
          >
            {product.name}
          </Link>

          {/* Compatible Models Preview */}
          <div className="mt-2 flex flex-wrap gap-1">
            {product.compatibleModels.slice(0, 3).map((m, idx) => (
              <span
                key={idx}
                className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium"
              >
                {m.model}
              </span>
            ))}
            {product.compatibleModels.length > 3 && (
              <span className="text-[11px] px-2 py-0.5 rounded-md bg-blue-50 text-[#2563EB] font-medium">
                +{product.compatibleModels.length - 3} model
              </span>
            )}
          </div>
        </div>

        {/* Colors & Price */}
        <div className="pt-2 border-t border-slate-100 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-base sm:text-lg font-bold text-[#0F172A]">
              {product.price.toLocaleString()} <span className="text-xs font-normal text-slate-500">so'm</span>
            </span>

            <div className="flex items-center gap-1.5">
              {product.colors.map((c, idx) => (
                <span
                  key={idx}
                  title={c.name}
                  className="w-4 h-4 rounded-full border border-slate-300 shadow-inner"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={`/product/${product.id}`}
              className="flex-1 text-center py-2 px-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
            >
              Modellar ({product.compatibleModels.length})
            </Link>
            <button
              disabled={!inStock}
              onClick={() => onQuickAdd(product)}
              className="p-2 rounded-xl bg-[#2563EB] text-white hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 transition"
              title="Savatchaga qo'shish"
            >
              <ShoppingCart className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
