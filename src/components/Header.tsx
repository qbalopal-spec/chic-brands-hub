import { ShoppingCart, Store, Home, Languages } from "lucide-react";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { Badge } from "./ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";

export const Header = () => {
  const navigate = useNavigate();
  const { language, toggleLanguage, t } = useLanguage();
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const { data: cartCount } = useQuery({
    queryKey: ['cart-count', user?.id],
    queryFn: async () => {
      if (!user) return 0;
      const { count } = await supabase
        .from('cart_items')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id);
      return count || 0;
    },
    enabled: !!user,
  });

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <h1 
            className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent cursor-pointer"
            onClick={() => navigate('/')}
          >
            {t('BrandHub', 'براند هب')}
          </h1>
          <nav className="hidden md:flex gap-4">
            <Button variant="ghost" onClick={() => navigate('/')}>
              <Home className="h-4 w-4 mr-2" />
              {t('Home', 'الرئيسية')}
            </Button>
            <Button variant="ghost" onClick={() => navigate('/products')}>
              {t('Products', 'المنتجات')}
            </Button>
            <Button variant="ghost" onClick={() => navigate('/stores')}>
              <Store className="h-4 w-4 mr-2" />
              {t('Stores', 'المتاجر')}
            </Button>
          </nav>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={toggleLanguage}>
            <Languages className="h-5 w-5" />
          </Button>
          
          {user ? (
            <>
              <Button variant="ghost" size="icon" onClick={() => navigate('/cart')} className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                    {cartCount}
                  </Badge>
                )}
              </Button>
              <Button variant="outline" onClick={() => navigate('/store-dashboard')}>
                {t('My Store', 'متجري')}
              </Button>
              <Button variant="ghost" onClick={async () => {
                await supabase.auth.signOut();
                navigate('/auth');
              }}>
                {t('Logout', 'تسجيل خروج')}
              </Button>
            </>
          ) : (
            <Button onClick={() => navigate('/auth')}>
              {t('Login', 'تسجيل دخول')}
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};