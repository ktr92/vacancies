interface OptionProps {
  property: string;
  values: Set<string>;
}

export function Option({ property, values }: OptionProps) {
  return (
    <>
      <h2>{property}</h2>
      {[...values].map((v, ind) => (
        <label htmlFor={`${property}_${ind}`} key={`${property}_${ind}`}>
          <input type="checkbox" name={property} value="1" id={`${property}_${ind}`} />
          {v}
        </label>
      ))}
    </>
  );
}
