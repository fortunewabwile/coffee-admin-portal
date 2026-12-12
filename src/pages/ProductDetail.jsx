import { useParams, Link } from 'react-router-dom'
import { useProductsContext } from '../context/ProductsContext'
import StatusMessage from '../components/StatusMessage'

function ProductDetail() {
  const { id } = useParams()
  const { products, loading, error } = useProductsContext()

  if (loading || error) return <StatusMessage loading={loading} error={error} />

  const product = products.find((p) => String(p.id) === id)

  if (!product) return <p>Product not found.</p>

  return (
    <section className="product-detail">
      <Link to="/shop">← Back to shop</Link>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p>Origin: {product.origin}</p>
      <p>Price: ${Number(product.price).toFixed(2)}</p>
    </section>
  )
}

export default ProductDetail