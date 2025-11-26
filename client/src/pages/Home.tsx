import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CategoryFilter from "@/components/CategoryFilter";
import ProductGrid from "@/components/ProductGrid";
import CartDrawer, { CartItem } from "@/components/CartDrawer";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import TrustSection from "@/components/TrustSection";
import Footer from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";

import lettuceImg from "@assets/generated_images/product_photo_lettuce.png";
import tomatoesImg from "@assets/generated_images/product_photo_tomatoes.png";
import carrotsImg from "@assets/generated_images/product_photo_carrots.png";
import broccoliImg from "@assets/generated_images/product_photo_broccoli.png";
import applesImg from "@assets/generated_images/product_photo_apples.png";
import orangesImg from "@assets/generated_images/product_photo_oranges.png";
import spinachImg from "@assets/generated_images/product_photo_spinach.png";
import cucumbersImg from "@assets/generated_images/product_photo_cucumbers.png";
import strawberriesImg from "@assets/generated_images/product_photo_strawberries.png";

const productImageMap: Record<string, string> = {
  "product_photo_lettuce.png": lettuceImg,
  "product_photo_tomatoes.png": tomatoesImg,
  "product_photo_carrots.png": carrotsImg,
  "product_photo_broccoli.png": broccoliImg,
  "product_photo_apples.png": applesImg,
  "product_photo_oranges.png": orangesImg,
  "product_photo_spinach.png": spinachImg,
  "product_photo_cucumbers.png": cucumbersImg,
  "product_photo_strawberries.png": strawberriesImg,
};

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  const categories = ["Semua", "Sayuran", "Buah-buahan", "Herbs", "Paket Hemat"];

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['/api/products', activeCategory, searchQuery],
    queryFn: () => api.products.getAll({ 
      category: activeCategory, 
      search: searchQuery 
    }),
  });

  const handleAddToCart = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    const existingItem = cartItems.find((item) => item.id === productId);
    const productImage = productImageMap[product.image] || product.image;

    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      const newItem: CartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        unit: product.unit,
        image: productImage,
        quantity: 1,
      };
      setCartItems([...cartItems, newItem]);
    }

    toast({
      title: "Ditambahkan ke keranjang",
      description: `${product.name} berhasil ditambahkan`,
    });
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCartItems(
      cartItems.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
    toast({
      title: "Dihapus dari keranjang",
      description: "Produk berhasil dihapus dari keranjang",
    });
  };

  const handleCheckout = () => {
    const phoneNumber = "6281234567890";
    
    let message = "Halo, saya ingin memesan:\n\n";
    
    cartItems.forEach((item) => {
      message += `${item.name} - ${item.unit}\n`;
      message += `Jumlah: ${item.quantity}\n`;
      message += `Subtotal: Rp ${(item.price * item.quantity).toLocaleString('id-ID')}\n\n`;
    });
    
    const total = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    message += `Total: Rp ${total.toLocaleString('id-ID')}\n\n`;
    message += "Terima kasih!";

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
  };

  const scrollToProducts = () => {
    const productsSection = document.getElementById("products");
    productsSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setCartOpen(true)}
        onSearchChange={setSearchQuery}
        searchValue={searchQuery}
      />

      <main className="flex-1">
        <HeroSection onCTAClick={scrollToProducts} />

        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        <section id="products" className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <h2 className="text-2xl md:text-3xl font-bold mb-8">
              {activeCategory === "Semua" ? "Semua Produk" : activeCategory}
            </h2>
            {isLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="bg-accent rounded-lg h-80 animate-pulse" />
                ))}
              </div>
            ) : (
              <ProductGrid
                products={products.map((p) => ({
                  id: p.id,
                  name: p.name,
                  price: p.price,
                  unit: p.unit,
                  image: productImageMap[p.image] || p.image,
                }))}
                onAddToCart={handleAddToCart}
                onProductClick={(id) => console.log("Product clicked:", id)}
              />
            )}
          </div>
        </section>

        <TrustSection />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      <FloatingWhatsAppButton />
    </div>
  );
}
