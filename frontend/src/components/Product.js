import React from 'react'
import { Link } from 'react-router-dom'
import { Card } from 'react-bootstrap'
import Rating from './Rating'

const Product = ({ product }) => {
  return (
    <Card className='my-3 product-card'>
      <Link to={`/product/${product._id}`} className='img-wrap'>
        <img src={product.image} alt={product.name} />
      </Link>

      <Card.Body>
        <Link to={`/product/${product._id}`} className='product-name'>
          {product.name}
        </Link>

        <Rating value={product.rating} text={`(${product.numReviews})`} />

        <div className='product-footer'>
          <span className='price'>${product.price}</span>
          <Link
            to={`/product/${product._id}`}
            className='btn btn-primary btn-icon'
            aria-label='View product'
          >
            <i className='fas fa-arrow-right'></i>
          </Link>
        </div>
      </Card.Body>
    </Card>
  )
}

export default Product
