import ProductCard from '../ProductCard';

export default function ProductCardExample() {
  return (
    <div className="p-6 max-w-xs">
      <ProductCard
        id="1"
        name="Selada Hijau Segar"
        price={15000}
        unit="500 gram"
        image="/api/placeholder/300/300"
        onAddToCart={(id) => console.log('Added to cart:', id)}
        onClick={(id) => console.log('Product clicked:', id)}
      />
    </div>
  );
}
