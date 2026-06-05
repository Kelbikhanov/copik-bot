import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router';
import { api } from '@shared/api';
import { useShop } from '@app/providers/ThemeProvider';
import { IconButton, Button, BottomSheet } from '@shared/ui';
import { formatPrice, haptic, hapticNotification } from '@shared/lib';
import { OrderForm, FORM_CATEGORIES } from '@features/submit-order';
import type { OrderFormData } from '@features/submit-order';
import type { Product, Order } from '@shared/types';

export function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { shop } = useShop();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [ordering, setOrdering] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  // Ref to trigger form submit from external button
  const formRef = useRef<{ submit: () => void } | null>(null);

  // Track form data for the submit button
  const [formData, setFormData] = useState<OrderFormData | null>(null);
  const [formReady, setFormReady] = useState(false);

  useEffect(() => {
    if (!id) return;
    api.getProduct(id).then((p) => {
      setProduct(p);
      setLoading(false);
    });
  }, [id]);

  const needsForm = product ? FORM_CATEGORIES.includes(product.category) : false;

  const handleOrderWithForm = async (data: OrderFormData) => {
    if (!product || !shop) return;
    setOrdering(true);
    haptic('medium');

    // Build full order object
    const orderPayload = {
      shopId: shop.id,
      shopName: shop.name,
      productId: product.id,
      productName: product.name,
      productCategory: product.category,
      productPrice: product.price,
      customerName: data.name,
      customerPhone: data.phone,
      file: data.file ? {
        name: data.file.name,
        size: data.file.size,
        type: data.file.type,
      } : null,
      comment: data.comment || null,
      createdAt: new Date().toISOString(),
    };

    // ─── LOG TO CONSOLE ───
    console.log('═══════════════════════════════');
    console.log('📦 НОВЫЙ ЗАКАЗ:', orderPayload);
    console.log('═══════════════════════════════');

    try {
      const result = await api.createOrder({
        shopId: shop.id,
        productId: product.id,
      });
      setOrder(result);
      setSheetOpen(true);
      hapticNotification('success');
    } catch {
      hapticNotification('error');
    } finally {
      setOrdering(false);
    }
  };

  const handleOrderSimple = async () => {
    if (!product || !shop) return;
    setOrdering(true);
    haptic('medium');

    const orderPayload = {
      shopId: shop.id,
      shopName: shop.name,
      productId: product.id,
      productName: product.name,
      productCategory: product.category,
      productPrice: product.price,
      createdAt: new Date().toISOString(),
    };

    console.log('═══════════════════════════════');
    console.log('📦 НОВЫЙ ЗАКАЗ:', orderPayload);
    console.log('═══════════════════════════════');

    try {
      const result = await api.createOrder({
        shopId: shop.id,
        productId: product.id,
      });
      setOrder(result);
      setSheetOpen(true);
      hapticNotification('success');
    } catch {
      hapticNotification('error');
    } finally {
      setOrdering(false);
    }
  };

  if (loading || !product) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="w-8 h-8 border-[3px] border-accent/20 border-t-accent rounded-full animate-spin-slow" />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full relative">
      {/* Back button */}
      <div className="absolute top-3 left-4 z-10">
        <IconButton onClick={() => navigate(-1)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </IconButton>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {/* Hero */}
        <div className="h-[280px] bg-gradient-to-br from-surface2 to-surface flex flex-col items-center justify-center relative overflow-hidden">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <>
              <div className="w-[100px] h-[100px] bg-accent-soft rounded-[28px] flex items-center justify-center text-[52px] mb-4 border border-accent/15 relative z-[1]">
                {product.icon}
              </div>
              <div className="text-xs font-bold text-accent uppercase tracking-widest relative z-[1]">
                {product.category}
              </div>
            </>
          )}
        </div>

        {/* Body */}
        <div className="bg-bg rounded-t-[28px] -mt-7 relative z-[2] px-5 pt-6">
          {/* Category label */}
          <div className="inline-block bg-accent-soft text-accent text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-3">
            {product.category}
          </div>

          <h1 className="text-[22px] font-extrabold text-ink tracking-tight leading-tight mb-4">
            {product.name}
          </h1>

          {/* Price */}
          <div className="flex items-center gap-2.5 mb-6">
            <span className="text-[28px] font-extrabold text-accent tracking-tight">
              {product.priceFrom && <span className="text-sm text-ash mr-1">от</span>}
              {formatPrice(product.price)}
            </span>
            {product.priceLabel && (
              <span className="text-[13px] text-ash">{product.priceLabel}</span>
            )}
            {product.inStock && (
              <span className="ml-auto bg-emerald-500/15 text-emerald-400 text-[11px] font-bold px-2.5 py-1 rounded-full">
                Доступно
              </span>
            )}
          </div>

          {/* Tags */}
          {product.tags && product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-5">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 bg-surface border border-[var(--border)] rounded-full px-3 py-1.5 text-xs font-semibold text-text"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Description */}
          <div className="pt-4 border-t border-[var(--border)]">
            <h3 className="text-[11px] font-extrabold text-ash uppercase tracking-wider mb-2.5">
              Описание
            </h3>
            <p className="text-sm text-text leading-relaxed mb-2">
              {product.description}
            </p>
          </div>

          {/* Order form — only for categories that need it */}
          {needsForm && (
            <OrderForm
              productId={product.id}
              productName={product.name}
              productPrice={product.price}
              category={product.category}
              onSubmit={handleOrderWithForm}
              loading={ordering}
            />
          )}
        </div>
      </div>

      {/* Main button */}
      <div className="absolute bottom-0 left-0 right-0 bg-bg px-4 pt-3 pb-7 border-t border-[var(--border)] z-10">
        {needsForm ? (
          /* For form categories: submit button triggers form validation */
          <Button
            type="submit"
            form="order-form"
            disabled={ordering || !product.inStock}
          >
            {ordering ? 'Отправка...' : product.inStock ? 'Оформить заказ' : 'Нет в наличии'}
            {product.inStock && !ordering && (
              <span className="bg-ink/12 px-3 py-1 rounded-[9px] font-extrabold">
                {formatPrice(product.price)}
              </span>
            )}
          </Button>
        ) : (
          /* For simple categories: direct order */
          <Button onClick={handleOrderSimple} disabled={ordering || !product.inStock}>
            {ordering ? 'Отправка...' : product.inStock ? 'Заказать' : 'Нет в наличии'}
            {product.inStock && !ordering && (
              <span className="bg-ink/12 px-3 py-1 rounded-[9px] font-extrabold">
                {formatPrice(product.price)}
              </span>
            )}
          </Button>
        )}
      </div>

      {/* Order confirmation sheet */}
      <BottomSheet open={sheetOpen} onClose={() => setSheetOpen(false)}>
        <div className="flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mb-5 relative">
            <div className="absolute inset-[-8px] bg-accent rounded-full opacity-15 animate-pulse-ring" />
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-ink relative z-[1]">
              <path d="M4 12l5 5 11-12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <h2 className="text-[22px] font-extrabold text-ink tracking-tight mb-2">
            Заявка отправлена
          </h2>
          <p className="text-sm text-ash leading-snug max-w-[280px] mb-5">
            Мы увидели ваш заказ и скоро свяжемся с вами
          </p>

          {order && (
            <div className="w-full bg-surface2 border border-[var(--border)] rounded-2xl overflow-hidden text-left mb-3.5">
              <div className="flex items-center gap-3 p-4">
                <div className="w-12 h-12 rounded-xl overflow-hidden flex items-center justify-center bg-accent-soft flex-shrink-0">
                  {product.image ? (
                    <img src={product.image} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-[22px]">{order.productIcon}</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-bold text-ink leading-snug">{order.productName}</div>
                  <div className="text-[11px] text-ash">{product.category}</div>
                </div>
                <div className="text-base font-extrabold text-accent flex-shrink-0">
                  {formatPrice(order.price)}
                </div>
              </div>
            </div>
          )}

          <div className="w-full bg-accent-soft border border-accent/12 rounded-[14px] p-3.5 flex items-start gap-2.5 text-left mb-5">
            <svg className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
              <path d="M12 8v4m0 4h0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <p className="text-xs text-accent leading-snug font-medium">
              <strong className="font-bold">Что дальше:</strong>{' '}
              {shop?.address
                ? `приходите по адресу ${shop.address}. Оплата на месте.`
                : 'продавец свяжется с вами в Telegram.'}
            </p>
          </div>

          <Button onClick={() => { setSheetOpen(false); navigate('/catalog', { replace: true }); }}>
            Вернуться в каталог
          </Button>
          <button
            onClick={() => setSheetOpen(false)}
            className="w-full h-11 bg-transparent border-0 text-ash text-sm font-semibold cursor-pointer mt-1"
          >
            Закрыть
          </button>
        </div>
      </BottomSheet>
    </div>
  );
}
