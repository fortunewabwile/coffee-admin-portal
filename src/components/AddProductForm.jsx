import { useState, useRef, useEffect, useId } from 'react'
import { useProductsContext } from '../context/ProductsContext'

const emptyForm = { name: '', description: '', origin: '', price: '' }

function AddProductForm() {
  const { addProduct } = useProductsContext()
  const [form, setForm] = useState(emptyForm)
  const [message, setMessage] = useState('')
  const nameRef = useRef(null)
  const baseId = useId()

  // Focus the first field when the form appears
  useEffect(() => {
    nameRef.current.focus()
  }, [])
// One handler for all fields: each input's `name` attribute matches a key
// in the form state, so [name]: value updates the right field.
  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      await addProduct({ ...form, price: Number(form.price) })
      setForm(emptyForm)
      setMessage('Product added!')
      nameRef.current.focus()
    } catch (err) {
      setMessage(err.message)
    }
  }

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      <h3>Add a New Product</h3>

      <label htmlFor={`${baseId}-name`}>Name</label>
      <input
        id={`${baseId}-name`}
        name="name"
        ref={nameRef}
        value={form.name}
        onChange={handleChange}
        required
      />

      <label htmlFor={`${baseId}-description`}>Description</label>
      <input
        id={`${baseId}-description`}
        name="description"
        value={form.description}
        onChange={handleChange}
        required
      />

      <label htmlFor={`${baseId}-origin`}>Origin</label>
      <input
        id={`${baseId}-origin`}
        name="origin"
        value={form.origin}
        onChange={handleChange}
        required
      />

      <label htmlFor={`${baseId}-price`}>Price</label>
      <input
        id={`${baseId}-price`}
        name="price"
        type="number"
        step="0.01"
        min="0"
        value={form.price}
        onChange={handleChange}
        required
      />

      <button type="submit">Add Product</button>
      {message && <p role="status">{message}</p>}
    </form>
  )
}

export default AddProductForm