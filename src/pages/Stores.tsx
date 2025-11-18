import { Header } from "@/components/Header";
import { AIChat } from "@/components/AIChat";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Store, Package } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Stores = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const { data: stores } = useQuery({
    queryKey: ['stores'],
    queryFn: async () => {
      const { data } = await supabase
        .from('stores')
        .select('*, products(count)');
      return data || [];
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">
            {t('All Stores', 'جميع المتاجر')}
          </h1>
          <Button onClick={() => navigate('/store-dashboard')}>
            {t('Create Store', 'إنشاء متجر')}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stores?.map((store) => (
            <Card key={store.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  {store.logo_url ? (
                    <img src={store.logo_url} alt={store.name} className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <Store className="h-8 w-8 text-primary" />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-1">{store.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {store.description || t('A great store with quality products', 'متجر رائع بمنتجات عالية الجودة')}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Package className="h-4 w-4" />
                    <span>{store.products?.[0]?.count || 0} {t('products', 'منتج')}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {stores?.length === 0 && (
          <div className="text-center py-16">
            <Store className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground mb-4">
              {t('No stores yet', 'لا توجد متاجر بعد')}
            </p>
            <Button onClick={() => navigate('/store-dashboard')}>
              {t('Create the first store', 'إنشاء أول متجر')}
            </Button>
          </div>
        )}
      </div>

      <AIChat />
    </div>
  );
};

export default Stores;