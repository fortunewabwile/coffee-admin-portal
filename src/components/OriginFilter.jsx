function OriginFilter({ origins, selected, onSelect }) {
  return (
    <div className="origin-filter">
      <label>
        <input
          type="radio"
          name="origin"
          checked={selected === 'All'}
          onChange={() => onSelect('All')}
        />
        All
      </label>
      {origins.map((origin) => (
        <label key={origin}>
          <input
            type="radio"
            name="origin"
            checked={selected === origin}
            onChange={() => onSelect(origin)}
          />
          {origin}
        </label>
      ))}
    </div>
  )
}

export default OriginFilter