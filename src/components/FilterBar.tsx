interface Props {
  filter: string;
  setFilter: (value: string) => void;
}

function FilterBar({ filter, setFilter }: Props) {
  const filters = ["all", "active", "completed"];

  return (
    <div className="filters">
      {filters.map((f) => (
        <button
          key={f}
          className={filter === f ? "active-filter" : ""}
          onClick={() => setFilter(f)}
        >
          {f.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
