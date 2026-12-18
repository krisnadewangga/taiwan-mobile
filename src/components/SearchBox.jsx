import { STRINGS } from '../strings.js'

export default function SearchBox({ value, onChange }) {
  return (
    <div className="search">
      <input
        type="search"
        className="search-input"
        value={value}
        placeholder={STRINGS.searchPlaceholder}
        aria-label={STRINGS.searchLabel}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button
          type="button"
          className="search-clear"
          aria-label={STRINGS.clearSearch}
          onClick={() => onChange('')}
        >
          ×
        </button>
      )}
    </div>
  )
}
