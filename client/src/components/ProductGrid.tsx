import ProductCard, { ProductCardProps } from "./ProductCard";

interface ProductGridProps {
  products: ProductCardProps[];
  onAddToCart?: (id: string) => void;
  onProductClick?: (id: string) => void;
}

export default function ProductGrid({
  products,
  onAddToCart,
  onProductClick,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg">Produk tidak ditemukan</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          {...product}
          onAddToCart={onAddToCart}
          onClick={onProductClick}
        />
      ))}
    </div>
  );
}
