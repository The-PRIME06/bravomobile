import React from 'react';
import { Smartphone, MapPin, Phone, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center text-white">
              <Smartphone className="w-4 h-4" />
            </div>
            <span className="text-lg font-extrabold text-[#0F172A]">
              Bravo <span className="text-[#2563EB]">Mobile</span>
            </span>
          </div>
          <p className="text-sm text-slate-500">
            Barcha turdagi telefonlar uchun sifatli g'iloflar, himoya oynalari, original zaryadniklar va audio aksessuarlar do'koni.
          </p>
        </div>

        <div className="space-y-2 text-sm text-slate-600">
          <h4 className="font-bold text-[#0F172A] mb-3">Aloqa va Manzil</h4>
          <p className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#2563EB]" /> Namangan shahri, Markaziy savdo majmuasi
          </p>
          <p className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-[#2563EB]" /> +998 90 123 45 67
          </p>
          <p className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#2563EB]" /> Har kuni: 09:00 – 20:00
          </p>
        </div>

        <div className="space-y-2 text-sm text-slate-500">
          <h4 className="font-bold text-[#0F172A] mb-3">Kafolat</h4>
          <p>Barcha elektron aksessuarlarga 1 oydan 6 oygacha rasmiy do'kon kafolati beriladi.</p>
        </div>
      </div>
    </footer>
  );
}
