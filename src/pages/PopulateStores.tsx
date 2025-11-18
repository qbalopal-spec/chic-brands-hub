import { useState } from "react";
import { Header } from "@/components/Header";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const PopulateStores = () => {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);

  const generateImage = async (prompt: string, type: string) => {
    const { data, error } = await supabase.functions.invoke('generate-store-assets', {
      body: { prompt, type }
    });
    
    if (error) throw error;
    return data.imageUrl;
  };

  const populateDatabase = async () => {
    setLoading(true);
    try {
      // Get current user
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        toast.error(t('Please login first', 'الرجاء تسجيل الدخول أولاً'));
        return;
      }

      // Store configurations
      const storesConfig = [
        {
          name: 'Nike Official Store',
          description: 'Premium athletic footwear and sportswear',
          logoPrompt: 'Modern minimalist Nike swoosh logo on white background, professional brand identity',
          products: [
            { nameEn: 'Air Max 270', nameAr: 'اير ماكس 270', descEn: 'Comfortable running shoes with air cushioning', descAr: 'أحذية جري مريحة مع وسادة هوائية', price: 150, brand: 'Nike', category: 'sportswear', prompt: 'Professional product photo of Nike Air Max 270 running shoes, white background, studio lighting' },
            { nameEn: 'Dri-FIT Training Shirt', nameAr: 'قميص تدريب دراي فت', descEn: 'Moisture-wicking athletic shirt', descAr: 'قميص رياضي ماص للرطوبة', price: 45, brand: 'Nike', category: 'sportswear', prompt: 'Nike Dri-FIT athletic training shirt, product photography, clean white background' },
            { nameEn: 'Sport Leggings', nameAr: 'ليقنز رياضي', descEn: 'High-performance workout leggings', descAr: 'ليقنز تمرين عالي الأداء', price: 65, brand: 'Nike', category: 'sportswear', prompt: 'Nike black sport leggings for women, professional product shot, white background' }
          ]
        },
        {
          name: 'Adidas Performance',
          description: 'Innovative sportswear and athletic gear',
          logoPrompt: 'Clean Adidas three stripes logo, professional brand design on white background',
          products: [
            { nameEn: 'Ultraboost 22', nameAr: 'الترابوست 22', descEn: 'Energy-returning running shoes', descAr: 'أحذية جري تعيد الطاقة', price: 180, brand: 'Adidas', category: 'sportswear', prompt: 'Adidas Ultraboost 22 running shoes, professional product photography, white studio background' },
            { nameEn: 'Tiro Training Pants', nameAr: 'بنطال تدريب تيرو', descEn: 'Classic training pants with 3-stripes', descAr: 'بنطال تدريب كلاسيكي بثلاث خطوط', price: 50, brand: 'Adidas', category: 'sportswear', prompt: 'Adidas Tiro black training pants, product photo, clean background' },
            { nameEn: 'Sport Backpack', nameAr: 'حقيبة ظهر رياضية', descEn: 'Durable athletic backpack', descAr: 'حقيبة ظهر رياضية متينة', price: 55, brand: 'Adidas', category: 'sportswear', prompt: 'Adidas black sport backpack, professional product photography, white background' }
          ]
        },
        {
          name: 'MAC Cosmetics Store',
          description: 'Professional makeup and beauty products',
          logoPrompt: 'Elegant MAC Cosmetics logo, luxury beauty brand, black and white minimalist design',
          products: [
            { nameEn: 'Ruby Woo Lipstick', nameAr: 'أحمر شفاه روبي وو', descEn: 'Iconic matte red lipstick', descAr: 'أحمر شفاه أحمر مطفي مميز', price: 25, brand: 'MAC', category: 'cosmetics', prompt: 'MAC Ruby Woo red lipstick product, luxury cosmetics photography, white background' },
            { nameEn: 'Studio Fix Foundation', nameAr: 'كريم أساس استوديو فيكس', descEn: 'Full coverage liquid foundation', descAr: 'كريم أساس سائل بتغطية كاملة', price: 35, brand: 'MAC', category: 'cosmetics', prompt: 'MAC Studio Fix foundation bottle, professional beauty product photography, clean white background' },
            { nameEn: 'Eye Shadow Palette', nameAr: 'باليت ظلال عيون', descEn: '12-color eyeshadow collection', descAr: 'مجموعة ظلال عيون 12 لون', price: 45, brand: 'MAC', category: 'cosmetics', prompt: 'MAC eyeshadow palette with 12 colors, luxury makeup product photo, white background' }
          ]
        },
        {
          name: "L'Oréal Beauty",
          description: 'Premium skincare and cosmetics',
          logoPrompt: "L'Oréal Paris logo, elegant beauty brand design, gold and white colors",
          products: [
            { nameEn: 'Revitalift Serum', nameAr: 'سيروم ريفيتاليفت', descEn: 'Anti-aging face serum with hyaluronic acid', descAr: 'سيروم مضاد للشيخوخة مع حمض الهيالورونيك', price: 30, brand: "L'Oréal", category: 'cosmetics', prompt: "L'Oréal Revitalift serum bottle, premium skincare product photography, white background" },
            { nameEn: 'Infallible Foundation', nameAr: 'كريم أساس انفاليبل', descEn: '24-hour long-lasting foundation', descAr: 'كريم أساس يدوم 24 ساعة', price: 28, brand: "L'Oréal", category: 'cosmetics', prompt: "L'Oréal Infallible foundation, professional cosmetics photography, clean background" },
            { nameEn: 'Voluminous Mascara', nameAr: 'ماسكارا فولومينوس', descEn: 'Volume-building mascara', descAr: 'ماسكارا لزيادة الكثافة', price: 15, brand: "L'Oréal", category: 'cosmetics', prompt: "L'Oréal Voluminous mascara tube, beauty product shot, white studio background" }
          ]
        },
        {
          name: 'Puma Athletics',
          description: 'Performance sportswear and footwear',
          logoPrompt: 'Puma leaping cat logo, athletic brand design, black on white background',
          products: [
            { nameEn: 'RS-X Sneakers', nameAr: 'حذاء ار اس اكس', descEn: 'Retro-inspired chunky sneakers', descAr: 'أحذية رياضية بتصميم كلاسيكي', price: 110, brand: 'Puma', category: 'sportswear', prompt: 'Puma RS-X chunky sneakers, colorful athletic shoes, product photography white background' },
            { nameEn: 'Training Jacket', nameAr: 'جاكيت تدريب', descEn: 'Water-resistant training jacket', descAr: 'جاكيت تدريب مقاوم للماء', price: 75, brand: 'Puma', category: 'sportswear', prompt: 'Puma black training jacket, athletic wear product photo, clean white background' },
            { nameEn: 'Gym Bag', nameAr: 'حقيبة رياضية', descEn: 'Spacious sports duffle bag', descAr: 'حقيبة رياضية واسعة', price: 40, brand: 'Puma', category: 'sportswear', prompt: 'Puma black gym duffle bag, sports equipment photography, white background' }
          ]
        },
        {
          name: 'Sephora Beauty Hub',
          description: 'Curated selection of beauty and skincare',
          logoPrompt: 'Sephora logo, elegant beauty retail brand, black and white striped design',
          products: [
            { nameEn: 'Glow Serum Set', nameAr: 'مجموعة سيروم توهج', descEn: 'Brightening serum collection', descAr: 'مجموعة سيروم للإشراقة', price: 65, brand: 'Sephora', category: 'cosmetics', prompt: 'Sephora glow serum set, luxury skincare collection, professional product photography white background' },
            { nameEn: 'Makeup Brush Set', nameAr: 'مجموعة فرش مكياج', descEn: 'Professional makeup brushes', descAr: 'فرش مكياج احترافية', price: 55, brand: 'Sephora', category: 'cosmetics', prompt: 'Sephora professional makeup brush set in case, beauty tools photography, white background' },
            { nameEn: 'Face Mask Collection', nameAr: 'مجموعة أقنعة وجه', descEn: 'Variety pack of face masks', descAr: 'مجموعة متنوعة من أقنعة الوجه', price: 35, brand: 'Sephora', category: 'cosmetics', prompt: 'Sephora face mask collection packages, skincare products, clean white background photography' }
          ]
        }
      ];

      let completedStores = 0;

      for (const storeConfig of storesConfig) {
        toast.info(`Creating ${storeConfig.name}...`);
        
        // Generate store logo
        const logoUrl = await generateImage(storeConfig.logoPrompt, 'logo');
        
        // Create store
        const { data: store, error: storeError } = await supabase
          .from('stores')
          .insert({
            owner_id: user.id,
            name: storeConfig.name,
            description: storeConfig.description,
            logo_url: logoUrl
          })
          .select()
          .single();

        if (storeError) throw storeError;

        // Generate and add products
        for (const product of storeConfig.products) {
          const imageUrl = await generateImage(product.prompt, 'product');
          
          const { error: productError } = await supabase
            .from('products')
            .insert({
              store_id: store.id,
              name_en: product.nameEn,
              name_ar: product.nameAr,
              description_en: product.descEn,
              description_ar: product.descAr,
              price: product.price,
              brand: product.brand,
              category: product.category,
              stock: 50,
              image_url: imageUrl
            });

          if (productError) throw productError;
        }

        completedStores++;
        toast.success(`${storeConfig.name} created! (${completedStores}/${storesConfig.length})`);
      }

      toast.success(t('All stores and products created!', 'تم إنشاء جميع المتاجر والمنتجات!'));
    } catch (error) {
      console.error('Error populating stores:', error);
      toast.error(t('Failed to create stores', 'فشل في إنشاء المتاجر'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container px-4 py-16 max-w-2xl mx-auto">
        <Card className="p-8 text-center">
          <h1 className="text-3xl font-bold mb-4">
            {t('Populate Sample Stores', 'إنشاء متاجر تجريبية')}
          </h1>
          <p className="text-muted-foreground mb-8">
            {t(
              'This will create 6 conceptual stores (Nike, Adidas, MAC, L\'Oréal, Puma, Sephora) with AI-generated logos and products.',
              'سيتم إنشاء 6 متاجر تجريبية (نايك، أديداس، ماك، لوريال، بوما، سيفورا) مع شعارات ومنتجات مولدة بالذكاء الاصطناعي.'
            )}
          </p>
          <Button 
            onClick={populateDatabase} 
            disabled={loading}
            size="lg"
            className="gap-2"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {loading 
              ? t('Creating Stores...', 'جاري إنشاء المتاجر...')
              : t('Create Sample Stores', 'إنشاء متاجر تجريبية')
            }
          </Button>
          <p className="text-sm text-muted-foreground mt-4">
            {t('This may take 2-3 minutes', 'قد يستغرق 2-3 دقائق')}
          </p>
        </Card>
      </div>
    </div>
  );
};

export default PopulateStores;