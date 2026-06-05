import { useState, useRef, type FormEvent } from 'react';

/** Categories that require the order form */
export const FORM_CATEGORIES = [
  'Печать на простой бумаге',
  'Фото на документы',
  'Фотопечать',
];

export interface OrderFormData {
  name: string;
  phone: string;
  file: File | null;
  comment: string;
}

interface Props {
  productId: string;
  productName: string;
  productPrice: number;
  category: string;
  onSubmit: (data: OrderFormData) => void;
  loading?: boolean;
}

export function OrderForm({ onSubmit, loading }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileRef = useRef<HTMLInputElement>(null);

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Укажите имя';
    if (!phone.trim()) errs.phone = 'Укажите номер телефона';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    if (!validate()) return;

    onSubmit({
      name: name.trim(),
      phone: phone.trim(),
      file,
      comment: comment.trim(),
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    setFile(f);
  };

  const removeFile = () => {
    setFile(null);
    if (fileRef.current) fileRef.current.value = '';
  };

  const inputBase = 'w-full px-4 py-3 rounded-xl bg-bg border text-ink placeholder-dim text-sm outline-none transition-colors font-sans';

  return (
    <form id="order-form" onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* Section header */}
      <div className="pt-5 border-t border-[var(--border)]">
        <h3 className="text-[11px] font-extrabold text-ash uppercase tracking-wider mb-1">
          Оформить заказ
        </h3>
        <p className="text-xs text-dim">Заполните форму и мы свяжемся с вами</p>
      </div>

      {/* Name */}
      <div>
        <label className="block text-xs font-semibold text-ash mb-1.5">
          Имя <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: '' })); }}
          placeholder="Как к вам обращаться"
          className={`${inputBase} ${errors.name ? 'border-red-500/60 focus:border-red-500' : 'border-[var(--border)] focus:border-accent'}`}
        />
        {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
      </div>

      {/* Phone */}
      <div>
        <label className="block text-xs font-semibold text-ash mb-1.5">
          Номер телефона <span className="text-red-400">*</span>
        </label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => { setPhone(e.target.value); setErrors((p) => ({ ...p, phone: '' })); }}
          placeholder="+7 999 123-45-67"
          className={`${inputBase} ${errors.phone ? 'border-red-500/60 focus:border-red-500' : 'border-[var(--border)] focus:border-accent'}`}
        />
        {errors.phone && <p className="text-xs text-red-400 mt-1">{errors.phone}</p>}
      </div>

      {/* File upload */}
      <div>
        <label className="block text-xs font-semibold text-ash mb-1.5">
          Прикрепить файл
          <span className="text-dim font-normal ml-1">(необязательно)</span>
        </label>

        {!file ? (
          <label className="flex items-center gap-3 w-full px-4 py-3 rounded-xl bg-bg border border-dashed border-[var(--border)] cursor-pointer transition-colors hover:border-accent group">
            <div className="w-9 h-9 rounded-lg bg-accent-soft flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-accent">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <span className="text-sm text-text font-medium">Выбрать файл</span>
              <span className="text-[10px] text-dim block">PDF, JPG, PNG, DOC до 10 МБ</span>
            </div>
            <input
              ref={fileRef}
              type="file"
              onChange={handleFileChange}
              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
              className="hidden"
            />
          </label>
        ) : (
          <div className="flex items-center gap-3 w-full px-4 py-3 rounded-xl bg-accent-soft border border-accent/15">
            <div className="w-9 h-9 rounded-lg bg-accent/15 flex items-center justify-center flex-shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-accent">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="M14 2v6h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-sm text-ink font-medium truncate block">{file.name}</span>
              <span className="text-[10px] text-ash">{(file.size / 1024).toFixed(0)} КБ</span>
            </div>
            <button
              type="button"
              onClick={removeFile}
              className="w-7 h-7 rounded-full bg-surface flex items-center justify-center text-ash hover:text-red-400 transition-colors flex-shrink-0 border-0 cursor-pointer"
            >
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Comment */}
      <div>
        <label className="block text-xs font-semibold text-ash mb-1.5">
          Комментарий к заказу
          <span className="text-dim font-normal ml-1">(необязательно)</span>
        </label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Пожелания, уточнения, количество копий..."
          rows={3}
          className={`${inputBase} border-[var(--border)] focus:border-accent resize-none`}
        />
      </div>
    </form>
  );
}
