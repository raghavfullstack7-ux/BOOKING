import { useState } from 'react'
import Button from './Button'

// ─── helpers ──────────────────────────────────────────────────────────
function SectionTitle({ children }) {
  return (
    <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
      {children}
    </h3>
  )
}

function CheckGroup({ options, selected, onChange }) {
  return (
    <div className="space-y-2">
      {options.map((opt) => (
        <label key={opt} className="flex items-center gap-2.5 cursor-pointer group">
          <input
            type="checkbox"
            checked={selected.includes(opt)}
            onChange={() => {
              onChange(
                selected.includes(opt)
                  ? selected.filter((s) => s !== opt)
                  : [...selected, opt]
              )
            }}
            className="w-4 h-4 rounded border-gray-300 accent-black cursor-pointer"
          />
          <span className="text-sm text-gray-700 group-hover:text-black transition-colors">{opt}</span>
        </label>
      ))}
    </div>
  )
}

// ─── defaults ─────────────────────────────────────────────────────────
const AIRLINES   = ['IndiGo', 'Air India', 'SpiceJet', 'Vistara', 'GoFirst', 'AirAsia']
const CLASSES    = ['Economy', 'Premium Economy', 'Business', 'First']
const DEP_TIMES  = ['Early Morning (00–06)', 'Morning (06–12)', 'Afternoon (12–18)', 'Night (18–00)']
const RATINGS    = ['5 Stars', '4+ Stars', '3+ Stars', 'Any']

const initialState = {
  priceMin: 0,
  priceMax: 50000,
  airlines: [],
  classes:  [],
  times:    [],
  ratings:  [],
}

// ─── main ─────────────────────────────────────────────────────────────
export default function FilterSidebar({ onApply, onReset, maxPrice = 50000 }) {
  const [filters, setFilters] = useState(initialState)

  const set = (key, val) => setFilters((f) => ({ ...f, [key]: val }))

  const handleReset = () => {
    setFilters(initialState)
    onReset?.()
  }

  const handleApply = () => {
    onApply?.(filters)
  }

  return (
    <aside className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 w-full space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-base text-gray-900">Filters</h2>
        <button
          onClick={handleReset}
          className="text-xs font-medium text-gray-400 hover:text-black underline underline-offset-2 transition-colors"
        >
          Reset all
        </button>
      </div>

      {/* Price Range */}
      <div>
        <SectionTitle>Price Range</SectionTitle>
        <div className="space-y-2">
          <input
            type="range"
            min={0}
            max={maxPrice}
            step={500}
            value={filters.priceMax}
            onChange={(e) => set('priceMax', Number(e.target.value))}
            className="w-full accent-black cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>₹{filters.priceMin.toLocaleString()}</span>
            <span>₹{filters.priceMax.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* Airlines / Operators */}
      <div>
        <SectionTitle>Airlines / Operators</SectionTitle>
        <CheckGroup
          options={AIRLINES}
          selected={filters.airlines}
          onChange={(v) => set('airlines', v)}
        />
      </div>

      <hr className="border-gray-100" />

      {/* Class */}
      <div>
        <SectionTitle>Class</SectionTitle>
        <CheckGroup
          options={CLASSES}
          selected={filters.classes}
          onChange={(v) => set('classes', v)}
        />
      </div>

      <hr className="border-gray-100" />

      {/* Departure Time */}
      <div>
        <SectionTitle>Departure Time</SectionTitle>
        <CheckGroup
          options={DEP_TIMES}
          selected={filters.times}
          onChange={(v) => set('times', v)}
        />
      </div>

      <hr className="border-gray-100" />

      {/* Rating */}
      <div>
        <SectionTitle>Rating</SectionTitle>
        <CheckGroup
          options={RATINGS}
          selected={filters.ratings}
          onChange={(v) => set('ratings', v)}
        />
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-2 pt-1">
        <Button onClick={handleApply} fullWidth size="md">
          Apply Filters
        </Button>
        <Button onClick={handleReset} variant="outline" fullWidth size="md">
          Reset
        </Button>
      </div>
    </aside>
  )
}
