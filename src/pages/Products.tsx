import { Header } from "@/components/Header";
import { AIChat } from "@/components/AIChat";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { ShoppingCart, Search } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const Products = () => {
  const { t, language } = useLanguage();
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });
  }, []);

  const { data: products, refetch } = useQuery({
    queryKey: ['products', search, categoryFilter],
    queryFn: async () => {
      let query = supabase.from('products').select('*');
      
      if (categoryFilter !== 'all') {
        query = query.eq('category', categoryFilter);
      }
      
      const { data } = await query;
      
      if (!data) return [];
      
      return data.filter(product => {
        const name = language === 'en' ? product.name_en : product.name_ar;
        return name.toLowerCase().includes(search.toLowerCase()) ||
               product.brand.toLowerCase().includes(search.toLowerCase());
      });
    },
  });

  const addToCart = async (productId: string) => {
    if (!user) {
      toast.error(t('Please login to add items to cart', 'الرجاء تسجيل الدخول لإضافة المنتجات'));
      return;
    }

    const { error } = await supabase
      .from('cart_items')
      .upsert({
        user_id: user.id,
        product_id: productId,
        quantity: 1,
      }, {
        onConflict: 'user_id,product_id'
      });

    if (error) {
      toast.error(t('Failed to add to cart', 'فشل في الإضافة إلى السلة'));
    } else {
      toast.success(t('Added to cart', 'تمت الإضافة إلى السلة'));
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">
          {t('All Products', 'جميع المنتجات')}
        </h1>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder={t('Search products...', 'البحث عن المنتجات...')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('All Categories', 'جميع الفئات')}</SelectItem>
              <SelectItem value="cosmetics">{t('Cosmetics', 'مستحضرات التجميل')}</SelectItem>
              <SelectItem value="sportswear">{t('Sportswear', 'ملابس رياضية')}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products?.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-all">
              <div className="aspect-square bg-muted flex items-center justify-center">
                {product.image_url ? (
                  <img src={product.image_url} alt={product.name_en} className="w-full h-full object-cover" />
                ) : (
                  <div className="text-6xl">{product.category === 'cosmetics' ? '💄' : '👕'}</div>
                )}
              </div>
              <div className="p-4 space-y-2">
                <p className="text-sm text-muted-foreground">{product.brand}</p>
                <h3 className="font-semibold line-clamp-2">
                  {language === 'en' ? product.name_en : product.name_ar}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {language === 'en' ? product.description_en : product.description_ar}
                </p>
                <div className="flex items-center justify-between pt-2">
                  <p className="text-xl font-bold text-primary">${product.price}</p>
                  <Button size="sm" onClick={() => addToCart(product.id)}>
                    <ShoppingCart className="h-4 w-4 mr-1" />
                    {t('Add', 'أضف')}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {products?.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            {t('No products found', 'لم يتم العثور على منتجات')}
          </div>
        )}
      </div>

      <AIChat />
    </div>
  );
};

export default Products;