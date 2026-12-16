import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Form, Button } from 'react-bootstrap'

const SORT_OPTIONS = [
  { value: '', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
]

// params: { category, minPrice, maxPrice, sort, inStock }
const ProductFilters = ({ params, onChange }) => {
  const [categories, setCategories] = useState([])
  const [minPrice, setMinPrice] = useState(params.minPrice || '')
  const [maxPrice, setMaxPrice] = useState(params.maxPrice || '')

  useEffect(() => {
    axios
      .get('/api/products/categories')
      .then(({ data }) => setCategories(data))
      .catch(() => setCategories([]))
  }, [])

  useEffect(() => {
    setMinPrice(params.minPrice || '')
    setMaxPrice(params.maxPrice || '')
  }, [params.minPrice, params.maxPrice])

  const applyPrice = (e) => {
    e.preventDefault()
    onChange({ minPrice, maxPrice })
  }

  const hasFilters =
    params.category ||
    params.minPrice ||
    params.maxPrice ||
    params.sort ||
    params.inStock

  return (
    <div className='filters-bar'>
      <div className='filter-chips'>
        <button
          type='button'
          className={`chip ${!params.category ? 'active' : ''}`}
          onClick={() => onChange({ category: '' })}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            type='button'
            key={c}
            className={`chip ${params.category === c ? 'active' : ''}`}
            onClick={() => onChange({ category: c })}
          >
            {c}
          </button>
        ))}
      </div>

      <div className='filter-controls'>
        <Form inline onSubmit={applyPrice} className='price-filter'>
          <Form.Control
            type='number'
            min='0'
            placeholder='Min $'
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
          <span className='mx-2'>–</span>
          <Form.Control
            type='number'
            min='0'
            placeholder='Max $'
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
          <Button type='submit' variant='light' className='ml-2'>
            Apply
          </Button>
        </Form>

        <Form.Check
          custom
          type='switch'
          id='in-stock-switch'
          label='In stock only'
          checked={params.inStock === 'true'}
          onChange={(e) => onChange({ inStock: e.target.checked ? 'true' : '' })}
        />

        <Form.Control
          as='select'
          className='sort-select'
          value={params.sort || ''}
          onChange={(e) => onChange({ sort: e.target.value })}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </Form.Control>

        {hasFilters && (
          <button
            type='button'
            className='chip clear'
            onClick={() =>
              onChange({
                category: '',
                minPrice: '',
                maxPrice: '',
                sort: '',
                inStock: '',
              })
            }
          >
            <i className='fas fa-times mr-1'></i> Clear
          </button>
        )}
      </div>
    </div>
  )
}

export default ProductFilters
