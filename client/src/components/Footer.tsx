import { SiWhatsapp, SiFacebook, SiInstagram } from "react-icons/si";
import { Mail, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card border-t mt-12">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">SayurFresh</h3>
            <p className="text-muted-foreground mb-4">
              Menyediakan sayur dan buah segar langsung dari petani lokal untuk keluarga Indonesia
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="hover-elevate active-elevate-2 inline-flex items-center justify-center w-10 h-10 rounded-md bg-accent"
                data-testid="link-facebook"
              >
                <SiFacebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="hover-elevate active-elevate-2 inline-flex items-center justify-center w-10 h-10 rounded-md bg-accent"
                data-testid="link-instagram"
              >
                <SiInstagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="hover-elevate active-elevate-2 inline-flex items-center justify-center w-10 h-10 rounded-md bg-accent"
                data-testid="link-whatsapp"
              >
                <SiWhatsapp className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Kontak</h3>
            <div className="space-y-3 text-muted-foreground">
              <div className="flex items-start gap-2">
                <SiWhatsapp className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span>+62 812-3456-7890</span>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span>hello@sayurfresh.com</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span>Jakarta, Indonesia</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span>Senin - Minggu: 08:00 - 20:00</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Informasi</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground" data-testid="link-cara-pesan">
                  Cara Pesan
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground" data-testid="link-area-pengiriman">
                  Area Pengiriman
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground" data-testid="link-faq">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground" data-testid="link-kebijakan-privasi">
                  Kebijakan Privasi
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-8 text-center text-muted-foreground">
          <p>© 2024 SayurFresh. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
