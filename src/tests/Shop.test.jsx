import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Shop from '../pages/Shop'

const { mockProducts } = vi.hoisted(() => ({
  mockProducts: [
    { id: 1, name: 'Vanilla Bean', description: 'Nutty', origin: 'Colombia', price: 10 },
    { id: 2, name: 'House Blend', description: 'Rich', origin: 'Vietnam', price: 12 },
    { id: 3, name: 'Andes Gold', description: 'Sweet', origin: 'Colombia', price: 13 },
  ],
}))

vi.mock('../context/ProductsContext', () => ({
  useProductsContext: () => ({
    products: mockProducts,
    loading: false,
    error: null,
  }),
}))

function renderShop() {
  render(
    <MemoryRouter>
      <Shop />
    </MemoryRouter>
  )
}

describe('Shop', () => {
  it('shows all products at first', () => {
    renderShop()
    expect(screen.getByText('Vanilla Bean')).toBeInTheDocument()
    expect(screen.getByText('House Blend')).toBeInTheDocument()
    expect(screen.getByText('Andes Gold')).toBeInTheDocument()
  })

  it('filters products as the user types in the search box', async () => {
    const user = userEvent.setup()
    renderShop()

    await user.type(screen.getByRole('searchbox'), 'house')

    expect(screen.getByText('House Blend')).toBeInTheDocument()
    expect(screen.queryByText('Vanilla Bean')).not.toBeInTheDocument()
  })

  it('filters products by origin', async () => {
    const user = userEvent.setup()
    renderShop()

    await user.click(screen.getByLabelText('Colombia'))

    expect(screen.getByText('Vanilla Bean')).toBeInTheDocument()
    expect(screen.getByText('Andes Gold')).toBeInTheDocument()
    expect(screen.queryByText('House Blend')).not.toBeInTheDocument()
  })

  it('shows a message when nothing matches', async () => {
    const user = userEvent.setup()
    renderShop()

    await user.type(screen.getByRole('searchbox'), 'zzz')

    expect(screen.getByText('No products match your search.')).toBeInTheDocument()
  })
})