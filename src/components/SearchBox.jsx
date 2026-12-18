import { STRINGS } from '../strings.js'

export default function SearchBox({ value, onChange }) {
  return (
    <div className="relative">
      <input
        type="search"
        className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-10 pr-10 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-[#e25959] focus:ring-4 focus:ring-[#e25959]/10"
        value={value}
        placeholder={STRINGS.searchPlaceholder}
        aria-label={STRINGS.searchLabel}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button
          type="button"
          className="absolute right-2.5 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full bg-slate-100 text-lg leading-none text-slate-500 transition hover:bg-slate-200 hover:text-slate-800"
          aria-label={STRINGS.clearSearch}
          onClick={() => onChange('')}
        >
          ×
        </button>
      )}
      <svg className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </svg>
    </div>
  )
}
