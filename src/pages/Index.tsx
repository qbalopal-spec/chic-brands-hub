import { useLanguage } from "@/contexts/LanguageContext";
import { Header } from "@/components/Header";
import { AIChat } from "@/components/AIChat";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Store, ShoppingBag } from "lucide-react";

const Index = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const brands = [
    { name: 'Nike', image: '/brands/nike.jpg' },
    { name: 'Adidas', image: '/brands/adidas.jpg' },
    { name: 'Puma', image: '/brands/puma.jpg' },
    { name: "L'Oréal", image: '/brands/loreal.jpg' },
    { name: 'MAC', image: '/brands/mac.jpg' },
    { name: 'Sephora', image: '/brands/sephora.jpg' },
    { name: 'Under Armour', image: '/brands/underarmour.jpg' },
    { name: 'Reebok', image: '/brands/reebok.jpg' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden py-12">
        <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/20 via-vibrant-purple/10 to-energy-orange/20 animate-pulse"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(205,100%,55%,0.15),transparent_50%)]"></div>
        <div className="container px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-electric-blue via-vibrant-purple to-energy-orange bg-clip-text text-transparent animate-fade-in drop-shadow-[0_0_40px_rgba(59,130,246,0.6)]">
              {t('Top Brands', 'أفضل العلامات')}
            </h1>
            <div className="flex flex-wrap gap-4 justify-center pt-2">
              <Button size="lg" onClick={() => navigate('/products')} className="gap-2 text-base px-8 py-6 shadow-[0_0_30px_hsl(205,100%,55%,0.5)] animate-pulse-glow">
                <ShoppingBag className="h-5 w-5" />
                {t('Shop', 'تسوق')}
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate('/stores')} className="gap-2 text-base px-8 py-6">
                <Store className="h-5 w-5" />
                {t('Stores', 'المتاجر')}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Gallery */}
      <section className="py-12 container px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-black mb-2 bg-gradient-to-r from-electric-blue to-neon-green bg-clip-text text-transparent animate-fade-in">
            {t('Shop By Brand', 'تسوق حسب العلامة')}
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {brands.map((brand, index) => (
            <Card 
              key={brand.name} 
              className="group overflow-hidden border-2 border-border hover:border-electric-blue hover:shadow-[0_0_50px_hsl(205,100%,55%,0.5)] transition-all duration-500 cursor-pointer transform hover:scale-110 hover:-rotate-2 bg-card/50 backdrop-blur-sm animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => navigate('/products')}
            >
              <div className="aspect-square relative">
                <img 
                  src={brand.image} 
                  alt={brand.name}
                  className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700 brightness-90 group-hover:brightness-110 group-hover:saturate-150"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/0 to-neon-green/0 group-hover:from-electric-blue/20 group-hover:to-neon-green/20 transition-all duration-500"></div>
                <div className="absolute inset-0 flex items-end justify-center pb-6">
                  <span className="text-2xl font-black text-foreground group-hover:text-electric-blue transition-all duration-300 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] group-hover:scale-110 group-hover:drop-shadow-[0_0_20px_hsl(205,100%,55%,0.8)]">
                    {brand.name}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <AIChat />
    </div>
  );
};

export default Index;