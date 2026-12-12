// Hooks must be called before any early return (loading/error), because
// React requires hooks to run in the same order on every render.
import { useState } from 'react'
import { useProductsContext } from '../context/ProductsContext'
import SearchBar from '../components/SearchBar'
import OriginFilter from '../components/OriginFilter'
import ProductList from '../components/ProductList'
import StatusMessage from '../components/StatusMessage'

function Shop() {
  const { products, loading, error } = useProductsContext()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedOrigin, setSelectedOrigin] = useState('All')

  if (loading || error) return <StatusMessage loading={loading} error={error} />

  const origins = [...new Set(products.map((p) => p.origin))]
// Filtering is done during render instead of stored in state. It is derived
// from `products`, `searchTerm` and `selectedOrigin`, so it can never go out
// of sync with them.
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
    const matchesOrigin =
      selectedOrigin === 'All' || p.origin === selectedOrigin
    return matchesSearch && matchesOrigin
  })

  return (
    <div className="shop-layout">
      <aside className="sidebar">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        <OriginFilter
          origins={origins}
          selected={selectedOrigin}
          onSelect={setSelectedOrigin}
        />
      </aside>
      <ProductList products={filteredProducts} />
    </div>
  )
}

export default Shop