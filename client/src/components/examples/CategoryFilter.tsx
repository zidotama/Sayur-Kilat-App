import { useState } from 'react';
import CategoryFilter from '../CategoryFilter';

export default function CategoryFilterExample() {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const categories = ['Semua', 'Sayuran', 'Buah-buahan', 'Herbs', 'Paket Hemat'];

  return (
    <CategoryFilter
      categories={categories}
      activeCategory={activeCategory}
      onCategoryChange={setActiveCategory}
    />
  );
}
