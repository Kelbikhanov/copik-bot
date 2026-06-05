import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useShop } from '@app/providers/ThemeProvider';
import { SPLASH_DURATION, POWERED_BY } from '@shared/config/constants';

export function SplashPage() {
  const navigate = useNavigate();
  const { shop, loading } = useShop();

  useEffect(() => {
    if (!loading && shop) {
      const timer = setTimeout(() => {
        navigate('/catalog', { replace: true });
      }, SPLASH_DURATION);
      return () => clearTimeout(timer);
    }
  }, [loading, shop, navigate]);

  return (
    <div className="flex flex-col h-full bg-accent relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-[15%] -right-10 w-[180px] h-[180px] rounded-full bg-white/5" />
      <div className="absolute bottom-[20%] -left-[60px] w-[220px] h-[220px] rounded-full bg-white/4" />

      {/* Center content */}
      <div className="flex-1 flex flex-col items-center justify-center px-10 relative z-10">
        {/* Logo */}
        <div className="w-24 h-24 bg-white/15 backdrop-blur-sm rounded-[28px] flex items-center justify-center text-[52px] mb-7">
          {shop?.logo ?? '🛍'}
        </div>

        {/* Name */}
        <h1 className="text-[32px] font-extrabold text-ink tracking-tight text-center mb-2">
          {shop?.name ?? 'Загрузка...'}
        </h1>

        {/* Tagline */}
        <p className="text-sm text-ink/70 text-center mb-16 tracking-wider uppercase font-semibold">
          {shop?.tagline ?? ''}
        </p>

        {/* Spinner */}
        <div className="w-8 h-8 border-[3px] border-ink/15 border-t-ink/90 rounded-full animate-spin-slow" />
      </div>

      {/* Footer */}
      <p className="text-center text-ink/40 text-[11px] font-semibold tracking-wider pb-9 relative z-10">
        {POWERED_BY}
      </p>
    </div>
  );
}
