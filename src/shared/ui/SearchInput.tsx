interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchInput({ value, onChange, placeholder = 'Поиск...' }: Props) {
  return (
    <div className="h-11 bg-surface border border-[var(--border)] rounded-[14px] flex items-center px-3.5 gap-2.5">
      <svg viewBox="0 0 24 24" fill="none" className="w-[18px] h-[18px] text-ash flex-shrink-0">
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
        <path d="M21 21l-4.3-4.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 border-none bg-transparent outline-none font-sans text-sm text-ink placeholder-dim min-w-0"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="w-5 h-5 rounded-full bg-surface2 flex items-center justify-center text-ash text-xs border-0 cursor-pointer"
        >
          ✕
        </button>
      )}
    </div>
  );
}
