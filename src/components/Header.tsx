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
    <header className="sticky top-0 z-50 w-full border-b-2 border-electric-blue/30 bg-background/90 backdrop-blur-lg shadow-[0_0_20px_hsl(205,100%,55%,0.1)]">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <h1 
            className="text-2xl font-black bg-gradient-to-r from-electric-blue via-vibrant-purple to-neon-green bg-clip-text text-transparent cursor-pointer hover:scale-105 transition-transform"
            onClick={() => navigate('/')}
          >
            {t('BrandHub', 'براند هب')}
          </h1>
          <nav className="hidden md:flex gap-2">
            <Button variant="ghost" onClick={() => navigate('/')} className="font-semibold">
              <Home className="h-4 w-4 mr-2" />
              {t('Home', 'الرئيسية')}
            </Button>
            <Button variant="ghost" onClick={() => navigate('/products')} className="font-semibold">
              {t('Products', 'المنتجات')}
            </Button>
            <Button variant="ghost" onClick={() => navigate('/stores')} className="font-semibold">
              <Store className="h-4 w-4 mr-2" />
              {t('Stores', 'المتاجر')}
            </Button>
          </nav>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={toggleLanguage} className="hover:text-electric-blue">
            <Languages className="h-5 w-5" />
          </Button>
          
          {user ? (
            <>
              <Button variant="ghost" size="icon" onClick={() => navigate('/cart')} className="relative hover:text-electric-blue">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-neon-green text-background font-bold">
                    {cartCount}
                  </Badge>
                )}
              </Button>
              <Button variant="outline" onClick={() => navigate('/store-dashboard')} className="font-semibold">
                {t('My Store', 'متجري')}
              </Button>
              <Button variant="ghost" onClick={async () => {
                await supabase.auth.signOut();
                navigate('/auth');
              }} className="font-semibold">
                {t('Logout', 'تسجيل خروج')}
              </Button>
            </>
          ) : (
            <Button onClick={() => navigate('/auth')} className="font-bold">
              {t('Login', 'تسجيل دخول')}
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};