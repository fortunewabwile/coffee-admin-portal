import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ProductCard from '../components/ProductCard'

const product = {
  id: 1,
  name: 'Vanilla Bean',
  description: 'Medium roast, nutty flavor',
  origin: 'Colombia',
  price: 10,
}

function renderCard() {
  render(
    <MemoryRouter>
      <ProductCard product={product} />
    </MemoryRouter>
  )
}

describe('ProductCard', () => {
  it('shows the product details', () => {
    renderCard()
    expect(screen.getByText('Vanilla Bean')).toBeInTheDocument()
    expect(screen.getByText('Medium roast, nutty flavor')).toBeInTheDocument()
    expect(screen.getByText('Colombia')).toBeInTheDocument()
    expect(screen.getByText('$10.00')).toBeInTheDocument()
  })

  it('links to the product detail page', () => {
    renderCard()
    expect(screen.getByRole('link')).toHaveAttribute('href', '/shop/1')
  })
})