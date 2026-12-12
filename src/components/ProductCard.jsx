import { Link } from 'react-router-dom'

function ProductCard({ product }) {
  return (
    <Link to={`/shop/${product.id}`} className="product-card">
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p>{product.origin}</p>
      <p>${Number(product.price).toFixed(2)}</p>
    </Link>
  )
}

export default ProductCard