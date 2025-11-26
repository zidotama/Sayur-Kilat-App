import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/hero_banner_fresh_produce_basket.png";

interface HeroSectionProps {
  onCTAClick?: () => void;
}

export default function HeroSection({ onCTAClick }: HeroSectionProps) {
  return (
    <section className="relative h-[400px] md:h-[500px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
      </div>

      <div className="relative h-full max-w-7xl mx-auto px-4 md:px-6 flex items-center">
        <div className="max-w-2xl text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Sayur & Buah Segar Langsung dari Petani
          </h1>
          <p className="text-lg md:text-xl mb-6 text-white/90">
            Belanja sayuran dan buah-buahan segar berkualitas premium. Gratis ongkir untuk pembelian di atas Rp 50.000
          </p>
          <Button
            size="lg"
            onClick={onCTAClick}
            className="bg-primary hover:bg-primary text-primary-foreground"
            data-testid="button-hero-cta"
          >
            Belanja Sekarang
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
