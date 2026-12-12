import { useState, useEffect } from 'react'
import { API_URL } from '../config'

function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // GET: load all products once when the app starts
  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch(API_URL)
        if (!response.ok) throw new Error('Failed to load products')
        const data = await response.json()
        setProducts(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  // POST: send a new product, then add the saved version to state
  async function addProduct(newProduct) {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProduct),
    })
    if (!response.ok) throw new Error('Failed to add product')
    const saved = await response.json()
    setProducts((prev) => [...prev, saved])
    return saved
  }

  // PATCH: send only the changed fields, then replace that product in state
  async function updateProduct(id, changes) {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(changes),
    })
    if (!response.ok) throw new Error('Failed to update product')
    const updated = await response.json()
    setProducts((prev) => prev.map((p) => (p.id === id ? updated : p)))
    return updated
  }

  return { products, loading, error, addProduct, updateProduct }
}

export default useProducts