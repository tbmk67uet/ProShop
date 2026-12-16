import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Carousel } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import Loader from './Loader'
import Message from './Message'
import { listTopProducts } from '../actions/productActions'

const ProductCarousel = () => {
  const dispatch = useDispatch()

  const productTopRated = useSelector((state) => state.productTopRated)
  const { loading, error, products } = productTopRated

  useEffect(() => {
    dispatch(listTopProducts())
  }, [dispatch])

  return loading ? (
    <Loader />
  ) : error ? (
    <Message variant='danger'>{error}</Message>
  ) : (
    <Carousel pause='hover' className='hero-carousel'>
      {products.map((product) => (
        <Carousel.Item key={product._id}>
          <Link to={`/product/${product._id}`} className='hero-slide'>
            <div className='hero-text'>
              <span className='badge badge-pill'>
                <i className='fas fa-star mr-1'></i> Top rated
              </span>
              <h2>{product.name}</h2>
              <div className='hero-price'>${product.price}</div>
              <span className='btn'>
                Shop now <i className='fas fa-arrow-right ml-1'></i>
              </span>
            </div>
            <img src={product.image} alt={product.name} />
          </Link>
        </Carousel.Item>
      ))}
    </Carousel>
  )
}

export default ProductCarousel
