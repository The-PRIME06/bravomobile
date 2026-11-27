import React, { useRef } from 'react';
import HeroBanner from '../components/HeroBanner';
import CategoryFilter from '../components/CategoryFilter';
import ProductCard from '../components/ProductCard';

export default function HomePage({
  products,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  wishlist,
  onToggleWishlist,
  onQuickAdd,
}) {
  const catalogRef = useRef(null);

  const filteredProducts = products.filter((p) => {
    const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.compatibleModels.some((m) => m.model.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      <HeroBanner onExploreClick={scrollToCatalog} />

      <main ref={catalogRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#0F172A]">Mahsulotlar katalogi</h2>
            <p className="text-sm text-slate-500">
              Jami {filteredProducts.length} ta mahsulot topildi
            </p>
          </div>
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-2">
            <p className="text-lg font-semibold text-slate-700">Hech narsa topilmadi</p>
            <p className="text-sm text-slate-500">
              Boshqa telefon modeli yoki kategoriya nomini kiritib ko'ring.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
