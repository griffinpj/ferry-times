'use client';

interface Props {
  value: string;
  onChange: (v: string) => void;
  min?: string;
}

export function DateField({ value, onChange, min }: Props) {
  return (
    <div className="flex-1 sm:max-w-[200px]">
      <label className="block px-4 pt-3 text-[11px] font-medium uppercase tracking-wider text-ink-500">
        Date
      </label>
      <input
        type="date"
        value={value}
        min={min}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent px-4 pb-3 pt-0.5 text-base font-medium text-ink-900 ring-focus"
      />
    </div>
  );
}
