import { Truck, Shield, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Truck,
    title: "Gratis Ongkir",
    description: "Untuk pembelian di atas Rp 50.000",
  },
  {
    icon: Shield,
    title: "Jaminan Kesegaran",
    description: "100% segar atau uang kembali",
  },
  {
    icon: Clock,
    title: "Pengiriman Cepat",
    description: "Same-day delivery area tertentu",
  },
];

export default function TrustSection() {
  return (
    <section className="py-12 md:py-16 bg-accent">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 md:mb-12">
          Kenapa Belanja di SayurFresh?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
