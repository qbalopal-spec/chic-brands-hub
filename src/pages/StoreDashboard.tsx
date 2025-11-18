import { Header } from "@/components/Header";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const StoreDashboard = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [user, setUser] = useState(null);
  const [storeName, setStoreName] = useState("");
  const [storeDescription, setStoreDescription] = useState("");
  
  const [productNameEn, setProductNameEn] = useState("");
  const [productNameAr, setProductNameAr] = useState("");
  const [productDescEn, setProductDescEn] = useState("");
  const [productDescAr, setProductDescAr] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productBrand, setProductBrand] = useState("");
  const [productCategory, setProductCategory] = useState("cosmetics");
  const [productStock, setProductStock] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate('/auth');
        return;
      }
      setUser(session.user);
    });
  }, [navigate]);

  const { data: store } = useQuery({
    queryKey: ['my-store', user?.id],
    queryFn: async () => {
      if (!user) return null;
      const { data } = await supabase
        .from('stores')
        .select('*')
        .eq('owner_id', user.id)
        .single();
      return data;
    },
    enabled: !!user,
  });

  const { data: products } = useQuery({
    queryKey: ['my-products', store?.id],
    queryFn: async () => {
      if (!store) return [];
      const { data } = await supabase
        .from('products')
        .select('*')
        .eq('store_id', store.id);
      return data || [];
    },
    enabled: !!store,
  });

  const createStore = useMutation({
    mutationFn: async () => {
      const { error } = await supabase
        .from('stores')
        .insert({
          owner_id: user.id,
          name: storeName,
          description: storeDescription,
        });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success(t('Store created', 'تم إنشاء المتجر'));
      queryClient.invalidateQueries({ queryKey: ['my-store'] });
      setStoreName("");
      setStoreDescription("");
    },
  });

  const addProduct = useMutation({
    mutationFn: async () => {
      const { error } = await supabase
        .from('products')
        .insert({
          store_id: store.id,
          name_en: productNameEn,
          name_ar: productNameAr,
          description_en: productDescEn,
          description_ar: productDescAr,
          price: parseFloat(productPrice),
          brand: productBrand,
          category: productCategory,
          stock: parseInt(productStock),
        });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success(t('Product added', 'تمت إضافة المنتج'));
      queryClient.invalidateQueries({ queryKey: ['my-products'] });
      setProductNameEn("");
      setProductNameAr("");
      setProductDescEn("");
      setProductDescAr("");
      setProductPrice("");
      setProductBrand("");
      setProductStock("");
    },
  });

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container px-4 py-8 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">
          {t('Store Dashboard', 'لوحة تحكم المتجر')}
        </h1>

        {!store ? (
          <Card className="p-6">
            <h2 className="text-2xl font-semibold mb-4">
              {t('Create Your Store', 'إنشاء متجرك')}
            </h2>
            <div className="space-y-4">
              <Input
                placeholder={t('Store Name', 'اسم المتجر')}
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
              />
              <Textarea
                placeholder={t('Store Description', 'وصف المتجر')}
                value={storeDescription}
                onChange={(e) => setStoreDescription(e.target.value)}
              />
              <Button onClick={() => createStore.mutate()}>
                {t('Create Store', 'إنشاء المتجر')}
              </Button>
            </div>
          </Card>
        ) : (
          <div className="space-y-8">
            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">{store.name}</h2>
              <p className="text-muted-foreground">{store.description}</p>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-6">
                {t('Add New Product', 'إضافة منتج جديد')}
              </h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    placeholder={t('Product Name (English)', 'اسم المنتج (إنجليزي)')}
                    value={productNameEn}
                    onChange={(e) => setProductNameEn(e.target.value)}
                  />
                  <Input
                    placeholder={t('Product Name (Arabic)', 'اسم المنتج (عربي)')}
                    value={productNameAr}
                    onChange={(e) => setProductNameAr(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Textarea
                    placeholder={t('Description (English)', 'الوصف (إنجليزي)')}
                    value={productDescEn}
                    onChange={(e) => setProductDescEn(e.target.value)}
                  />
                  <Textarea
                    placeholder={t('Description (Arabic)', 'الوصف (عربي)')}
                    value={productDescAr}
                    onChange={(e) => setProductDescAr(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    type="number"
                    placeholder={t('Price', 'السعر')}
                    value={productPrice}
                    onChange={(e) => setProductPrice(e.target.value)}
                  />
                  <Input
                    type="number"
                    placeholder={t('Stock', 'المخزون')}
                    value={productStock}
                    onChange={(e) => setProductStock(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    placeholder={t('Brand', 'العلامة التجارية')}
                    value={productBrand}
                    onChange={(e) => setProductBrand(e.target.value)}
                  />
                  <Select value={productCategory} onValueChange={setProductCategory}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cosmetics">{t('Cosmetics', 'مستحضرات التجميل')}</SelectItem>
                      <SelectItem value="sportswear">{t('Sportswear', 'ملابس رياضية')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={() => addProduct.mutate()} className="w-full">
                  {t('Add Product', 'إضافة المنتج')}
                </Button>
              </div>
            </Card>

            {products && products.length > 0 && (
              <Card className="p-6">
                <h2 className="text-2xl font-semibold mb-6">
                  {t('My Products', 'منتجاتي')}
                </h2>
                <div className="space-y-4">
                  {products.map((product) => (
                    <div key={product.id} className="border-b pb-4 last:border-0">
                      <div className="flex justify-between">
                        <div>
                          <h3 className="font-semibold">{product.name_en}</h3>
                          <p className="text-sm text-muted-foreground">{product.brand} - ${product.price}</p>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {t('Stock:', 'المخزون:')} {product.stock}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default StoreDashboard;