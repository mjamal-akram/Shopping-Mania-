import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Input from '../components/Input';
import ProductCard from '../components/ProductCard';
import ProductCardSkeleton from '../components/ProductCardSkeleton';
import SectionTitle from '../components/SectionTitle';
import useCart from '../context/useCart';
import { products } from '../data/mockData';
import useProductFilters from '../hooks/useProductFilters';
import Modal from '../components/Modal';

export default function ProductListingPage() {
  const { addToCart } = useCart();
  const [quickView, setQuickView] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();

  const categories = useMemo(() => ['All', ...new Set(products.map((item) => item.category))], []);
  const filter = useProductFilters(products);

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam && categories.includes(categoryParam)) {
      filter.setSelectedCategory(categoryParam);
    }
  }, [categories, filter, searchParams]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
      <SectionTitle eyebrow="Catalog" title="Explore Products" description="Filter by category, rating, price, and sort by your priorities." />

      <div className="mb-8 grid gap-4 rounded-2xl border border-white/10 bg-zinc-900/80 p-4 md:grid-cols-5">
        <Input placeholder="Search product..." value={filter.search} onChange={(e) => filter.setSearch(e.target.value)} className="md:col-span-2" />

        <select
          className="rounded-xl border border-white/15 bg-black/40 px-3 py-3 text-sm text-white outline-none focus:border-orange-500"
          value={filter.selectedCategory}
          onChange={(e) => filter.setSelectedCategory(e.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>

        <select
          className="rounded-xl border border-white/15 bg-black/40 px-3 py-3 text-sm text-white outline-none focus:border-orange-500"
          value={filter.minRating}
          onChange={(e) => filter.setMinRating(Number(e.target.value))}
        >
          <option value={0}>All Ratings</option>
          <option value={4}>4.0+</option>
          <option value={4.5}>4.5+</option>
        </select>

        <select
          className="rounded-xl border border-white/15 bg-black/40 px-3 py-3 text-sm text-white outline-none focus:border-orange-500"
          value={filter.sortBy}
          onChange={(e) => filter.setSortBy(e.target.value)}
        >
          <option value="popularity">Popularity</option>
          <option value="priceLowHigh">Price Low-High</option>
          <option value="priceHighLow">Price High-Low</option>
          <option value="rating">Top Rated</option>
        </select>

        <div className="md:col-span-5">
          <label className="mb-2 block text-xs uppercase tracking-wider text-zinc-400">Max Price: ${filter.maxPrice}</label>
          <input
            type="range"
            min={50}
            max={2000}
            value={filter.maxPrice}
            onChange={(e) => filter.setMaxPrice(Number(e.target.value))}
            className="w-full accent-orange-500"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {loading
          ? Array.from({ length: 8 }).map((_, index) => <ProductCardSkeleton key={index} />)
          : filter.filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={setQuickView} onAddToCart={addToCart} />
            ))}
      </div>

      {!loading && filter.filteredProducts.length === 0 ? (
        <p className="mt-8 text-center text-zinc-400">No products found for your filters.</p>
      ) : null}

      <Modal isOpen={Boolean(quickView)} product={quickView} onClose={() => setQuickView(null)} onAddToCart={addToCart} />
    </section>
  );
}
