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
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/20 via-vibrant-purple/10 to-energy-orange/20"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(205,100%,55%,0.1),transparent_50%)]"></div>
        <div className="container px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-6xl md:text-8xl font-black bg-gradient-to-r from-electric-blue via-vibrant-purple to-energy-orange bg-clip-text text-transparent animate-fade-in drop-shadow-[0_0_30px_rgba(59,130,246,0.5)]">
              {t('Discover Top Brands', 'اكتشف أفضل العلامات التجارية')}
            </h1>
            <p className="text-xl md:text-2xl text-foreground/90 font-medium">
              {t(
                'Shop from the worlds leading cosmetics and sportswear brands in one place',
                'تسوق من أفضل العلامات التجارية العالمية لمستحضرات التجميل والملابس الرياضية في مكان واحد'
              )}
            </p>
            <div className="flex flex-wrap gap-6 justify-center pt-4">
              <Button size="lg" onClick={() => navigate('/products')} className="gap-3 text-lg px-10 py-7 shadow-[0_0_30px_hsl(205,100%,55%,0.4)]">
                <ShoppingBag className="h-6 w-6" />
                {t('Shop Now', 'تسوق الآن')}
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate('/stores')} className="gap-3 text-lg px-10 py-7">
                <Store className="h-6 w-6" />
                {t('Browse Stores', 'تصفح المتاجر')}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Gallery */}
      <section className="py-24 container px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-electric-blue to-neon-green bg-clip-text text-transparent">
            {t('Our Premium Brands', 'علاماتنا التجارية الفاخرة')}
          </h2>
          <p className="text-xl text-muted-foreground">
            {t('Curated selection of world-class cosmetics and sportswear', 'تشكيلة منتقاة من أفضل مستحضرات التجميل والملابس الرياضية العالمية')}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {brands.map((brand) => (
            <Card 
              key={brand.name} 
              className="group overflow-hidden border-2 border-border hover:border-electric-blue hover:shadow-[0_0_40px_hsl(205,100%,55%,0.3)] transition-all duration-500 cursor-pointer transform hover:scale-105 bg-card/50 backdrop-blur-sm"
              onClick={() => navigate('/products')}
            >
              <div className="aspect-square relative">
                <img 
                  src={brand.image} 
                  alt={brand.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-90 group-hover:brightness-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                <div className="absolute inset-0 flex items-end justify-center pb-6">
                  <span className="text-2xl font-black text-foreground group-hover:text-electric-blue transition-colors duration-300 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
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