import React from 'react';
import { ArrowRight, ShieldCheck, Zap, Sparkles } from 'lucide-react';
import heroImg from '../assets/images/hero-banner.png';

export default function HeroBanner({ onExploreClick }) {
  return (
    <section className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="bg-gradient-to-br from-[#0F172A] via-slate-900 to-[#1E3A8A] rounded-2xl p-6 sm:p-10 lg:p-12 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-lg">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-blue-200 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Yangi kolleksiya — iPhone 16 & Samsung S24 seriyasi</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Telefoningiz uchun sifatli va zamonaviy aksessuarlar
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
              Original MagSafe g'iloflar, 9H himoya oynalari, tezkor GaN zaryadniklar va simsiz quloqchinlar. O'z modelingizga mosini bir zumda toping.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onExploreClick}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-blue-500 text-white font-semibold text-sm transition shadow-md"
              >
                <span>Katalogni ko'rish</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-4 text-xs text-slate-300">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#10B981]" /> Kafolatlangan sifat
                </span>
                <span className="flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-amber-400" /> Tezkor yetkazish
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-slate-800/50">
              <img
                src={heroImg}
                alt="Bravo Mobile Accessories"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
