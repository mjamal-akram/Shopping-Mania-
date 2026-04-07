import { useMemo, useState } from 'react';

export default function useProductFilters(products) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(2000);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('popularity');

  const filteredProducts = useMemo(() => {
    const byFilter = products.filter((product) => {
      const matchSearch = product.title.toLowerCase().includes(search.toLowerCase());
      const matchCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchPrice = product.price <= maxPrice;
      const matchRating = product.rating >= minRating;
      return matchSearch && matchCategory && matchPrice && matchRating;
    });

    return [...byFilter].sort((a, b) => {
      if (sortBy === 'priceLowHigh') return a.price - b.price;
      if (sortBy === 'priceHighLow') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return b.popularity - a.popularity;
    });
  }, [maxPrice, minRating, products, search, selectedCategory, sortBy]);

  return {
    search,
    setSearch,
    selectedCategory,
    setSelectedCategory,
    maxPrice,
    setMaxPrice,
    minRating,
    setMinRating,
    sortBy,
    setSortBy,
    filteredProducts,
  };
}

