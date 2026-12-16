import { memo } from "react";
import { Option } from "../components/Option";
import type { Filters } from "../App";

interface FilterProps {
 params: Set<string>;
 paramValues: Map<string, Set<string>>;
 selectedFilters: Filters;
 onToggleFilter: (p: string, v: string) => void;
}

export const Filter = memo(function filterAside({
  params,
  paramValues,
  selectedFilters,
  onToggleFilter
}: FilterProps) {

  return (
    <aside className="catalog__filters" aria-label="Фильтры">
      <div className="filters">
        <div className="filters__items">
          {[...params].map((p) => (
            <div className="filters__item" key={p}>
              <Option selectedFilters={selectedFilters[p] ?? []} onToggleFilter={onToggleFilter} property={p} values={paramValues.get(p) ?? new Set()} />
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
});
