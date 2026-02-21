interface CatalogFilterProps {
  value: string;
  onChange: (value: string) => void;
}

export function CatalogFilter({ value, onChange }: CatalogFilterProps) {
  return (
    <label className="search-box">
      <span className="search-box__label">Поиск по каталогу</span>
      <input
        className="search-box__input"
        type="text"
        value={value}
        placeholder="Например, наушники"
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
