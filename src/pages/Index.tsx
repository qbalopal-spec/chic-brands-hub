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
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-24">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-primary via-primary/80 to-secondary bg-clip-text text-transparent animate-fade-in">
              {t('Discover Top Brands', 'اكتشف أفضل العلامات التجارية')}
            </h1>
            <p className="text-2xl text-muted-foreground">
              {t(
                'Shop from the worlds leading cosmetics and sportswear brands in one place',
                'تسوق من أفضل العلامات التجارية العالمية لمستحضرات التجميل والملابس الرياضية في مكان واحد'
              )}
            </p>
            <div className="flex flex-wrap gap-6 justify-center pt-4">
              <Button size="lg" onClick={() => navigate('/products')} className="gap-2 text-lg px-8 py-6">
                <ShoppingBag className="h-6 w-6" />
                {t('Shop Now', 'تسوق الآن')}
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate('/stores')} className="gap-2 text-lg px-8 py-6">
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
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {t('Our Premium Brands', 'علاماتنا التجارية الفاخرة')}
          </h2>
          <p className="text-xl text-muted-foreground">
            {t('Curated selection of world-class cosmetics and sportswear', 'تشكيلة منتقاة من أفضل مستحضرات التجميل والملابس الرياضية العالمية')}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {brands.map((brand) => (
            <Card 
              key={brand.name} 
              className="group overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-105"
              onClick={() => navigate('/products')}
            >
              <div className="aspect-square relative">
                <img 
                  src={brand.image} 
                  alt={brand.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                  <span className="text-2xl font-bold text-foreground">{brand.name}</span>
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