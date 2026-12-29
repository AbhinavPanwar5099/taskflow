import { FILTERS, type Filter } from '../types';

interface FilterBarProps {
  current: Filter;
  onChange: (filter: Filter) => void;
  openCount: number;
}

const LABELS: Record<Filter, string> = {
  all: 'All',
  active: 'Active',
  done: 'Done',
};

export function FilterBar({ current, onChange, openCount }: FilterBarProps) {
  return (
    <div className="filter-bar">
      <span className="filter-bar__count">
        {openCount} {openCount === 1 ? 'item' : 'items'} left
      </span>
      <div className="filter-bar__buttons" role="group" aria-label="Filter tasks">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            className={`btn btn--chip${f === current ? ' is-active' : ''}`}
            aria-pressed={f === current}
            onClick={() => onChange(f)}
          >
            {LABELS[f]}
          </button>
        ))}
      </div>
    </div>
  );
}
