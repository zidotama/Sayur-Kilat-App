import { useState, useMemo } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CategoryFilter from "@/components/CategoryFilter";
import ProductGrid from "@/components/ProductGrid";
import CartDrawer, { CartItem } from "@/components/CartDrawer";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import TrustSection from "@/components/TrustSection";
import Footer from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";

import lettuceImg from "@assets/generated_images/product_photo_lettuce.png";
import tomatoesImg from "@assets/generated_images/product_photo_tomatoes.png";
import carrotsImg from "@assets/generated_images/product_photo_carrots.png";
import broccoliImg from "@assets/generated_images/product_photo_broccoli.png";
import applesImg from "@assets/generated_images/product_photo_apples.png";
import orangesImg from "@assets/generated_images/product_photo_oranges.png";
import spinachImg from "@assets/generated_images/product_photo_spinach.png";
import cucumbersImg from "@assets/generated_images/product_photo_cucumbers.png";
import strawberriesImg from "@assets/generated_images/product_photo_strawberries.png";

const mockProducts = [
  {
    id: "1",
    name: "Selada Hijau Segar",
    category: "Sayuran",
    price: 15000,
    unit: "500 gram",
    image: lettuceImg,
    description: "Selada hijau segar dari petani lokal",
  },
  {
    id: "2",
    name: "Tomat Merah",
    category: "Sayuran",
    price: 12000,
    unit: "1 kg",
    image: tomatoesImg,
    description: "Tomat merah segar dan matang sempurna",
  },
  {
    id: "3",
    name: "Wortel Segar",
    category: "Sayuran",
    price: 10000,
    unit: "1 kg",
    image: carrotsImg,
    description: "Wortel organik kaya vitamin A",
  },
  {
    id: "4",
    name: "Brokoli",
    category: "Sayuran",
    price: 18000,
    unit: "500 gram",
    image: broccoliImg,
    description: "Brokoli segar kaya nutrisi",
  },
  {
    id: "5",
    name: "Apel Fuji",
    category: "Buah-buahan",
    price: 35000,
    unit: "1 kg",
    image: applesImg,
    description: "Apel Fuji manis dan renyah",
  },
  {
    id: "6",
    name: "Jeruk Manis",
    category: "Buah-buahan",
    price: 25000,
    unit: "1 kg",
    image: orangesImg,
    description: "Jeruk manis kaya vitamin C",
  },
  {
    id: "7",
    name: "Bayam Hijau",
    category: "Sayuran",
    price: 8000,
    unit: "500 gram",
    image: spinachImg,
    description: "Bayam segar organik",
  },
  {
    id: "8",
    name: "Timun Segar",
    category: "Sayuran",
    price: 9000,
    unit: "1 kg",
    image: cucumbersImg,
    description: "Timun segar untuk salad",
  },
  {
    id: "9",
    name: "Strawberry",
    category: "Buah-buahan",
    price: 45000,
    unit: "500 gram",
    image: strawberriesImg,
    description: "Strawberry segar dan manis",
  },
];

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  const categories = ["Semua", "Sayuran", "Buah-buahan", "Herbs", "Paket Hemat"];

  const filteredProducts = useMemo(() => {
    return mockProducts.filter((product) => {
      const matchesCategory =
        activeCategory === "Semua" || product.category === activeCategory;
      const matchesSearch =
        searchQuery === "" ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleAddToCart = (productId: string) => {
    const product = mockProducts.find((p) => p.id === productId);
    if (!product) return;

    const existingItem = cartItems.find((item) => item.id === productId);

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
        image: product.image,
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
            <ProductGrid
              products={filteredProducts.map((p) => ({
                id: p.id,
                name: p.name,
                price: p.price,
                unit: p.unit,
                image: p.image,
              }))}
              onAddToCart={handleAddToCart}
              onProductClick={(id) => console.log("Product clicked:", id)}
            />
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
