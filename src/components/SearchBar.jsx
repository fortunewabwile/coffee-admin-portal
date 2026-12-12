import { useId } from 'react'

function SearchBar({ value, onChange }) {
  const inputId = useId()

  return (
    <div className="search-bar">
      <label htmlFor={inputId} className="visually-hidden">
        Search products
      </label>
      <input
        id={inputId}
        type="search"
        placeholder="Search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

export default SearchBar