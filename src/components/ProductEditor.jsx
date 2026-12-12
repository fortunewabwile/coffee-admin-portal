// Each row keeps its own draft price, so typing doesn't send a request.
// The PATCH only happens when the admin clicks Save.
import { useState } from 'react'
import { useProductsContext } from '../context/ProductsContext'

function EditorRow({ product }) {
  const { updateProduct } = useProductsContext()
  const [price, setPrice] = useState(product.price)
  const [status, setStatus] = useState('')

  async function handleSave() {
    try {
      await updateProduct(product.id, { price: Number(price) })
      setStatus('Saved')
    } catch (err) {
      setStatus(err.message)
    }
  }

  return (
    <li className="editor-row">
      <span className="editor-name">{product.name}</span>
      <label>
        Price $
        <input
          type="number"
          step="0.01"
          min="0"
          value={price}
          onChange={(e) => {
            setPrice(e.target.value)
            setStatus('')
          }}
        />
      </label>
      <button onClick={handleSave}>Save</button>
      <span role="status">{status}</span>
    </li>
  )
}

function ProductEditor() {
  const { products } = useProductsContext()

  return (
    <section className="product-editor">
      <h3>Edit Prices</h3>
      <ul>
        {products.map((product) => (
          <EditorRow key={product.id} product={product} />
        ))}
      </ul>
    </section>
  )
}

export default ProductEditor