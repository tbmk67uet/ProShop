import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Row, Col } from 'react-bootstrap'
import Product from '../components/Product'
import Message from '../components/Message'
import Loader from '../components/Loader'
import Paginate from '../components/Paginate'
import ProductCarousel from '../components/ProductCarousel'
import ProductFilters from '../components/ProductFilters'
import Meta from '../components/Meta'
import { listProducts } from '../actions/productActions'

const FILTER_KEYS = ['category', 'minPrice', 'maxPrice', 'sort', 'inStock']

const HomeScreen = ({ match, location, history }) => {
  const keyword = match.params.keyword

  const pageNumber = match.params.pageNumber || 1

  const dispatch = useDispatch()

  const productList = useSelector((state) => state.productList)
  const { loading, error, products, page, pages } = productList

  const searchParams = new URLSearchParams(location.search)
  const params = {}
  FILTER_KEYS.forEach((k) => {
    params[k] = searchParams.get(k) || ''
  })
  const query = FILTER_KEYS.filter((k) => params[k])
    .map((k) => `${k}=${encodeURIComponent(params[k])}`)
    .join('&')

  const hasFilters = query !== ''

  const changeFilters = (changes) => {
    const next = { ...params, ...changes }
    const qs = FILTER_KEYS.filter((k) => next[k])
      .map((k) => `${k}=${encodeURIComponent(next[k])}`)
      .join('&')
    // changing filters always resets to the first page
    const base = keyword ? `/search/${keyword}` : '/'
    history.push(base + (qs ? `?${qs}` : ''))
  }

  useEffect(() => {
    dispatch(listProducts(keyword, pageNumber, query))
  }, [dispatch, keyword, pageNumber, query])

  return (
    <>
      <Meta />
      {!keyword && !hasFilters ? (
        <ProductCarousel />
      ) : (
        <Link to='/' className='btn btn-light'>
          <i className='fas fa-arrow-left mr-1'></i> Go Back
        </Link>
      )}
      <div className='section-header'>
        <div>
          <h1>{keyword ? `Results for "${keyword}"` : 'Latest Products'}</h1>
          <p>Discover our newest arrivals and best deals</p>
        </div>
      </div>

      <ProductFilters params={params} onChange={changeFilters} />

      {loading ? (
        <Loader />
      ) : error ? (
        <Message variant='danger'>{error}</Message>
      ) : products.length === 0 ? (
        <div className='empty-state'>
          <i className='fas fa-box-open'></i>
          <h3>No products found</h3>
          <p>Try adjusting your filters or search term.</p>
        </div>
      ) : (
        <>
          <Row>
            {products.map((product) => (
              <Col key={product._id} sm={12} md={6} lg={4} xl={3}>
                <Product product={product} />
              </Col>
            ))}
          </Row>
          <Paginate
            pages={pages}
            page={page}
            keyword={keyword ? keyword : ''}
            query={query}
          />
        </>
      )}
    </>
  )
}

export default HomeScreen
