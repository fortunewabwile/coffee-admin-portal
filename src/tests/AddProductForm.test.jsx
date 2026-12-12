import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import AddProductForm from '../components/AddProductForm'

const { addProduct } = vi.hoisted(() => ({ addProduct: vi.fn() }))

vi.mock('../context/ProductsContext', () => ({
  useProductsContext: () => ({ addProduct }),
}))

describe('AddProductForm', () => {
  beforeEach(() => {
    addProduct.mockReset()
    addProduct.mockResolvedValue({ id: 9 })
  })

  it('focuses the name field when it loads', () => {
    render(<AddProductForm />)
    expect(screen.getByLabelText('Name')).toHaveFocus()
  })

  it('submits the form data and clears the fields', async () => {
    const user = userEvent.setup()
    render(<AddProductForm />)

    await user.type(screen.getByLabelText('Name'), 'Test Coffee')
    await user.type(screen.getByLabelText('Description'), 'Smooth')
    await user.type(screen.getByLabelText('Origin'), 'Kenya')
    await user.type(screen.getByLabelText('Price'), '9.5')
    await user.click(screen.getByRole('button', { name: 'Add Product' }))

    expect(addProduct).toHaveBeenCalledWith({
      name: 'Test Coffee',
      description: 'Smooth',
      origin: 'Kenya',
      price: 9.5,
    })
    expect(await screen.findByText('Product added!')).toBeInTheDocument()
    expect(screen.getByLabelText('Name')).toHaveValue('')
  })

  it('shows an error message when saving fails', async () => {
    addProduct.mockRejectedValue(new Error('Failed to add product'))
    const user = userEvent.setup()
    render(<AddProductForm />)

    await user.type(screen.getByLabelText('Name'), 'Test Coffee')
    await user.type(screen.getByLabelText('Description'), 'Smooth')
    await user.type(screen.getByLabelText('Origin'), 'Kenya')
    await user.type(screen.getByLabelText('Price'), '9.5')
    await user.click(screen.getByRole('button', { name: 'Add Product' }))

    expect(await screen.findByText('Failed to add product')).toBeInTheDocument()
  })
})