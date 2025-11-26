import { Button } from "@/components/ui/button";
import { SiWhatsapp } from "react-icons/si";

interface FloatingWhatsAppButtonProps {
  onClick?: () => void;
  phoneNumber?: string;
}

export default function FloatingWhatsAppButton({
  onClick,
  phoneNumber = "6281234567890",
}: FloatingWhatsAppButtonProps) {
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      window.open(
        `https://wa.me/${phoneNumber}?text=Halo, saya ingin bertanya tentang produk di SayurFresh`,
        "_blank"
      );
    }
  };

  return (
    <Button
      size="lg"
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full shadow-lg"
      onClick={handleClick}
      data-testid="button-floating-whatsapp"
    >
      <SiWhatsapp className="h-6 w-6" />
    </Button>
  );
}
