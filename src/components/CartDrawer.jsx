import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, CheckCircle2 } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onSubmitOrder,
}) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [deliveryType, setDeliveryType] = useState('pickup');
  const [orderSuccess, setOrderSuccess] = useState(false);

  if (!isOpen) return null;

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = (e) => {
    e.preventDefault();
    if (!customerName.trim() || phone.trim().length < 9) return;

    onSubmitOrder({
      customerName,
      phone,
      deliveryType,
      items: cart,
      totalAmount,
    });

    setOrderSuccess(true);
    setTimeout(() => {
      setOrderSuccess(false);
      setCustomerName('');
      setPhone('+998 ');
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#2563EB]" />
            <h2 className="font-bold text-lg text-[#0F172A]">Savatcha ({cart.length})</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {orderSuccess ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#10B981] flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="text-xl font-bold text-[#0F172A]">Buyurtmangiz qabul qilindi!</h3>
              <p className="text-sm text-slate-500 max-w-xs">
                Bravo Mobile menejeri tez orada siz bilan bog'lanadi.
              </p>
            </div>
          ) : cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 text-slate-400 space-y-2">
              <ShoppingBag className="w-12 h-12 stroke-1" />
              <p className="text-sm font-medium">Savatchangiz hozircha bo'sh</p>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {cart.map((item) => (
                  <div
                    key={item.cartKey}
                    className="flex gap-3 p-3 rounded-xl border border-slate-200 bg-[#F8FAFC]"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-lg object-cover bg-white border border-slate-200"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-[#0F172A] truncate">
                        {item.name}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Model: <span className="font-medium text-slate-700">{item.selectedModel}</span> • Rang: {item.selectedColor}
                      </p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-sm font-bold text-[#2563EB]">
                          {(item.price * item.quantity).toLocaleString()} so'm
                        </span>
                        <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg px-1.5 py-0.5">
                          <button
                            onClick={() => onUpdateQty(item.cartKey, -1)}
                            className="p-1 text-slate-500 hover:text-slate-900"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-semibold w-5 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQty(item.cartKey, 1)}
                            className="p-1 text-slate-500 hover:text-slate-900"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.cartKey)}
                      className="text-slate-400 hover:text-rose-500 self-start p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Checkout Form (Firebase Firestore ready) */}
              <form id="checkout-form" onSubmit={handleCheckout} className="pt-4 border-t border-slate-200 space-y-3">
                <h3 className="font-bold text-sm text-[#0F172A]">Buyurtmani rasmiylashtirish</h3>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Ismingiz
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Masalan: Jasur"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Telefon raqamingiz
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+998 90 123 45 67"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Olish usuli
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDeliveryType('pickup')}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                        deliveryType === 'pickup'
                          ? 'bg-blue-50 border-[#2563EB] text-[#2563EB]'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      Do'kondan olib ketish
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryType('delivery')}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                        deliveryType === 'delivery'
                          ? 'bg-blue-50 border-[#2563EB] text-[#2563EB]'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      Yetkazib berish
                    </button>
                  </div>
                </div>
              </form>
            </>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && !orderSuccess && (
          <div className="p-5 border-t border-slate-200 bg-[#F8FAFC] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Jami to'lov:</span>
              <span className="text-xl font-extrabold text-[#0F172A]">
                {totalAmount.toLocaleString()} so'm
              </span>
            </div>
            <button
              type="submit"
              form="checkout-form"
              className="w-full py-3 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-sm transition shadow-sm"
            >
              Buyurtma berish
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
