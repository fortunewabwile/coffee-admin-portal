import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'

vi.mock('../context/ProductsContext', () => ({
  useProductsContext: () => ({
    products: [
      { id: 1, name: 'Vanilla Bean', description: 'Nutty', origin: 'Colombia', price: 10 },
    ],
    loading: false,
    error: null,
    addProduct: vi.fn(),
    updateProduct: vi.fn(),
  }),
}))

function renderApp(route = '/') {
  render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>
  )
}

describe('App routing', () => {
  it('shows the landing page at /', () => {
    renderApp('/')
    expect(screen.getByRole('heading', { name: 'Coffee R Us' })).toBeInTheDocument()
  })

  it('navigates to the Shop and Admin Portal pages', async () => {
    const user = userEvent.setup()
    renderApp('/')

    await user.click(screen.getByRole('link', { name: 'Shop' }))
    expect(screen.getByRole('searchbox')).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Admin Portal' }))
    expect(
      screen.getByRole('heading', { name: 'Add a New Product' })
    ).toBeInTheDocument()
  })

  it('shows a product detail page', () => {
    renderApp('/shop/1')
    expect(screen.getByRole('heading', { name: 'Vanilla Bean' })).toBeInTheDocument()
  })

  it('shows a not found message for unknown routes', () => {
    renderApp('/nope')
    expect(screen.getByText('Page not found')).toBeInTheDocument()
  })
})