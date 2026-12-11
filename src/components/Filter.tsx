import { memo } from "react";
import { Option } from "../components/Option";

interface FilterProps {
 params: Set<string>,
 paramValues: Map<string, Set<string>>
}

export const Filter = memo(function filterAside({
  params,
  paramValues,
}: FilterProps) {
  return (
    <aside className="catalog__filters" aria-label="Фильтры">
      <div className="filters">
        <div className="filters__items">
          {[...params].map((p) => (
            <div className="filters__item" key={p}>
              <Option property={p} values={paramValues.get(p) ?? new Set()} />
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
});
