import { useLanguage } from "@/contexts/LanguageContext";
import { Header } from "@/components/Header";
import { AIChat } from "@/components/AIChat";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Sparkles, Store, ShoppingBag } from "lucide-react";

const Index = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const { data: featuredProducts } = useQuery({
    queryKey: ['featured-products'],
    queryFn: async () => {
      const { data } = await supabase
        .from('products')
        .select('*')
        .limit(6);
      return data || [];
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-20">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {t('Discover Top Brands', 'اكتشف أفضل العلامات التجارية')}
            </h1>
            <p className="text-xl text-muted-foreground">
              {t(
                'Shop from the worlds leading cosmetics and sportswear brands in one place',
                'تسوق من أفضل العلامات التجارية العالمية لمستحضرات التجميل والملابس الرياضية في مكان واحد'
              )}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" onClick={() => navigate('/products')} className="gap-2">
                <ShoppingBag className="h-5 w-5" />
                {t('Shop Now', 'تسوق الآن')}
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate('/stores')} className="gap-2">
                <Store className="h-5 w-5" />
                {t('Browse Stores', 'تصفح المتاجر')}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Brands */}
      <section className="py-16 container px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">
            {t('Featured Brands', 'العلامات التجارية المميزة')}
          </h2>
          <p className="text-muted-foreground">
            {t('Top picks from your favorite brands', 'أفضل المنتجات من علاماتك التجارية المفضلة')}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-8">
          {['Nike', 'Adidas', 'Puma', 'L\'Oréal', 'MAC', 'Sephora', 'Under Armour', 'Reebok'].map((brand) => (
            <Card key={brand} className="p-8 flex items-center justify-center hover:shadow-lg transition-shadow cursor-pointer">
              <span className="text-2xl font-bold text-muted-foreground">{brand}</span>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts && featuredProducts.length > 0 && (
        <section className="py-16 bg-muted/30">
          <div className="container px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-3">
                {t('Featured Products', 'المنتجات المميزة')}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map((product) => (
                <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/products')}>
                  <div className="aspect-square bg-muted flex items-center justify-center">
                    {product.image_url ? (
                      <img src={product.image_url} alt={product.name_en} className="w-full h-full object-cover" />
                    ) : (
                      <Sparkles className="h-16 w-16 text-muted-foreground" />
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-muted-foreground mb-1">{product.brand}</p>
                    <h3 className="font-semibold mb-2">
                      {t(product.name_en, product.name_ar)}
                    </h3>
                    <p className="text-xl font-bold text-primary">${product.price}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      <AIChat />
    </div>
  );
};

export default Index;