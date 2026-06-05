import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { useShop } from '@app/providers/ThemeProvider';
import { api } from '@shared/api';
import { SearchInput } from '@shared/ui';
import { formatPrice } from '@shared/lib';
import type { Product, Category } from '@shared/types';

export function CatalogPage() {
  const { shop } = useShop();
  const navigate = useNavigate();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!shop) return;
    Promise.all([
      api.getProducts(shop.id),
      api.getCategories(shop.id),
    ]).then(([p, c]) => {
      setProducts(p);
      setCategories(c);
      setLoading(false);
    });
  }, [shop]);

  const filtered = useMemo(() => {
    let result = products;
    if (activeCategory) {
      result = result.filter((p) => p.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((p) => p.name.toLowerCase().includes(q));
    }
    return result;
  }, [products, activeCategory, search]);

  const grouped = useMemo(() => {
    const map = new Map<string, Product[]>();
    for (const p of filtered) {
      const arr = map.get(p.category) ?? [];
      arr.push(p);
      map.set(p.category, arr);
    }
    return Array.from(map.entries());
  }, [filtered]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="w-8 h-8 border-[3px] border-accent/20 border-t-accent rounded-full animate-spin-slow" />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-3.5 pb-3.5 flex-shrink-0">
        <div className="flex items-center gap-3 mb-3.5">
          <div className="w-[42px] h-[42px] bg-surface2 border-[1.5px] border-accent rounded-[10px] flex items-center justify-center text-xl flex-shrink-0">
            {shop?.logo ?? '🛍'}
          </div>
          <div className="min-w-0">
            <h1 className="text-[17px] font-extrabold text-ink tracking-tight leading-tight">
              {shop?.name}
            </h1>
            <p className="text-xs text-ash flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
              {shop?.address} · открыто
            </p>
          </div>
        </div>

        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder={`Поиск в ${shop?.name}...`}
        />
      </div>

      {/* Category chips */}
      {categories.length > 1 && (
        <div className="flex gap-2 px-4 pb-3 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap border cursor-pointer flex-shrink-0 transition-colors ${
              !activeCategory
                ? 'bg-accent text-ink border-transparent font-bold'
                : 'bg-surface border-[var(--border)] text-text'
            }`}
          >
            Все
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.name === activeCategory ? null : c.name)}
              className={`px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap border cursor-pointer flex-shrink-0 transition-colors ${
                c.name === activeCategory
                  ? 'bg-accent text-ink border-transparent font-bold'
                  : 'bg-surface border-[var(--border)] text-text'
              }`}
            >
              {c.icon} {c.name}
            </button>
          ))}
        </div>
      )}

      {/* Results count */}
      <div className="px-4 pb-3 text-xs text-ash font-semibold">
        <strong className="text-ink">{filtered.length}</strong>{' '}
        {filtered.length % 10 === 1 && filtered.length !== 11
          ? 'позиция'
          : filtered.length % 10 >= 2 && filtered.length % 10 <= 4 && (filtered.length < 12 || filtered.length > 14)
            ? 'позиции'
            : 'позиций'}
      </div>

      {/* Product list */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-6">
        {grouped.map(([category, items]) => (
          <div key={category} className="mb-5">
            {/* Category header */}
            {!activeCategory && grouped.length > 1 && (
              <div className="flex items-center gap-2.5 py-2.5 text-[14px] font-extrabold text-ink tracking-tight">
                {categories.find((c) => c.name === category)?.icon} {category}
                <span className="flex-1 h-px bg-[var(--border)]" />
                <span className="text-[11px] font-semibold text-ash">{items.length}</span>
              </div>
            )}

            {/* Cards */}
            <div className="flex flex-col gap-2.5">
              {items.map((p) => (
                <button
                  key={p.id}
                  onClick={() => navigate(`/product/${p.id}`)}
                  className="bg-surface border border-[var(--border)] rounded-2xl overflow-hidden flex items-center gap-0 cursor-pointer text-left transition-colors active:bg-surface2 w-full"
                >
                  {/* Image or icon */}
                  <div className="w-[80px] h-[80px] flex-shrink-0 flex items-center justify-center bg-surface2 overflow-hidden">
                    {p.image ? (
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <span className="text-3xl">{p.icon}</span>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0 px-3.5 py-3">
                    <div className="text-[13.5px] font-bold text-ink mb-1 leading-snug line-clamp-2">
                      {p.name}
                    </div>
                    <div className="text-[11px] text-ash leading-snug truncate mb-2">
                      {p.description}
                    </div>
                    <div className="text-[15px] font-extrabold text-accent">
                      {p.priceFrom && <span className="text-[10px] font-semibold text-ash mr-1">от</span>}
                      {formatPrice(p.price)}
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="pr-3.5 flex-shrink-0 text-dim">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="text-4xl mb-4">🔍</div>
            <p className="text-sm text-ash">Ничего не найдено</p>
          </div>
        )}
      </div>
    </div>
  );
}
