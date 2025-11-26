import ProductGrid from '../ProductGrid';

export default function ProductGridExample() {
  const products = [
    {
      id: '1',
      name: 'Selada Hijau Segar',
      price: 15000,
      unit: '500 gram',
      image: '/api/placeholder/300/300',
    },
    {
      id: '2',
      name: 'Tomat Merah',
      price: 12000,
      unit: '1 kg',
      image: '/api/placeholder/300/300',
    },
    {
      id: '3',
      name: 'Wortel Segar',
      price: 10000,
      unit: '1 kg',
      image: '/api/placeholder/300/300',
    },
    {
      id: '4',
      name: 'Brokoli',
      price: 18000,
      unit: '500 gram',
      image: '/api/placeholder/300/300',
    },
  ];

  return (
    <div className="p-6">
      <ProductGrid
        products={products}
        onAddToCart={(id) => console.log('Added to cart:', id)}
        onProductClick={(id) => console.log('Product clicked:', id)}
      />
    </div>
  );
}
