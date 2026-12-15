
interface OptionProps {
  property: string;
  values: Set<string>;
  selectedFilters: string[];
  onToggleFilter: (p: string, v: string) => void;
}

export function Option({
  property,
  values,
  selectedFilters,
  onToggleFilter,
}: OptionProps) {
  return (
    <>
      <h2>{property}</h2>
      {[...values].map((v, ind) => (
        <label htmlFor={`${property}_${ind}`} key={`${property}_${ind}`}>
          <input
            type="checkbox"
            name={property}
            value={v}
            id={`${property}_${ind}`}
            checked={selectedFilters.includes(v)}
            onChange={(e) => onToggleFilter(property, e.target.value)}
          />
          {v}
        </label>
      ))}
    </>
  );
}
