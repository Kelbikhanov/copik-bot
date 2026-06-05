import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Shop } from '@shared/types';
import { api } from '@shared/api';
import { getShopSlug, expandApp } from '@shared/lib';
import { DEFAULT_SHOP_SLUG } from '@shared/config/constants';

interface ShopContextValue {
  shop: Shop | null;
  loading: boolean;
}

const ShopContext = createContext<ShopContextValue>({ shop: null, loading: true });

export function useShop() {
  return useContext(ShopContext);
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [shop, setShop] = useState<Shop | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const slug = getShopSlug() ?? DEFAULT_SHOP_SLUG;

    api.getShop(slug).then((s) => {
      if (s) {
        setShop(s);
        applyTheme(s);
      }
      setLoading(false);
    });

    expandApp();
  }, []);

  return (
    <ShopContext.Provider value={{ shop, loading }}>
      {children}
    </ShopContext.Provider>
  );
}

function applyTheme(shop: Shop) {
  const root = document.documentElement;
  const t = shop.theme;

  root.style.setProperty('--color-bg', t.bg);
  root.style.setProperty('--color-surface', t.surface);
  root.style.setProperty('--color-surface2', t.surface2);
  root.style.setProperty('--color-ink', t.ink);
  root.style.setProperty('--color-text', t.text);
  root.style.setProperty('--color-ash', t.ash);
  root.style.setProperty('--color-accent', t.accent);
  root.style.setProperty('--color-accent2', t.accent2);
  root.style.setProperty('--color-accent-soft', t.accentSoft);

  // Update border colors based on mode
  if (t.mode === 'light') {
    root.style.setProperty('--border', 'rgba(27,34,18,0.08)');
    root.style.setProperty('--border2', 'rgba(27,34,18,0.04)');
  } else {
    root.style.setProperty('--border', 'rgba(255,255,255,0.08)');
    root.style.setProperty('--border2', 'rgba(255,255,255,0.04)');
  }

  // Update body bg
  document.body.style.background = t.bg;
}
