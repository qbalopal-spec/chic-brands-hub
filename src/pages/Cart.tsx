import { Header } from "@/components/Header";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Trash2, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { t, language } = useLanguage();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate('/auth');
        return;
      }
      setUser(session.user);
    });
  }, [navigate]);

  const { data: cartItems } = useQuery({
    queryKey: ['cart', user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data } = await supabase
        .from('cart_items')
        .select('*, products(*)')
        .eq('user_id', user.id);
      return data || [];
    },
    enabled: !!user,
  });

  const removeItem = useMutation({
    mutationFn: async (itemId: string) => {
      const { error } = await supabase
        .from('cart_items')
        .delete()
        .eq('id', itemId);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success(t('Removed from cart', 'تمت الإزالة من السلة'));
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      queryClient.invalidateQueries({ queryKey: ['cart-count'] });
    },
  });

  const total = cartItems?.reduce((sum, item) => sum + (item.products.price * item.quantity), 0) || 0;

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container px-4 py-8 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">
          {t('Shopping Cart', 'سلة التسوق')}
        </h1>

        {cartItems && cartItems.length > 0 ? (
          <div className="space-y-4">
            {cartItems.map((item) => (
              <Card key={item.id} className="p-4">
                <div className="flex gap-4">
                  <div className="w-24 h-24 bg-muted rounded flex-shrink-0 flex items-center justify-center">
                    {item.products.image_url ? (
                      <img src={item.products.image_url} alt={item.products.name_en} className="w-full h-full object-cover rounded" />
                    ) : (
                      <ShoppingBag className="h-8 w-8 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">
                      {language === 'en' ? item.products.name_en : item.products.name_ar}
                    </h3>
                    <p className="text-sm text-muted-foreground">{item.products.brand}</p>
                    <p className="text-lg font-bold text-primary mt-2">${item.products.price}</p>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeItem.mutate(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    <span className="text-sm text-muted-foreground">
                      {t('Qty:', 'الكمية:')} {item.quantity}
                    </span>
                  </div>
                </div>
              </Card>
            ))}

            <Card className="p-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold">{t('Total', 'المجموع')}</span>
                <span className="text-2xl font-bold text-primary">${total.toFixed(2)}</span>
              </div>
              <Button className="w-full" size="lg">
                {t('Checkout', 'إتمام الشراء')}
              </Button>
            </Card>
          </div>
        ) : (
          <div className="text-center py-16">
            <ShoppingBag className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground mb-4">
              {t('Your cart is empty', 'سلتك فارغة')}
            </p>
            <Button onClick={() => navigate('/products')}>
              {t('Start Shopping', 'ابدأ التسوق')}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;