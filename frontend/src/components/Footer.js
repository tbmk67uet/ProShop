import React from 'react'
import { Link } from 'react-router-dom'
import { Container, Row, Col } from 'react-bootstrap'

const Footer = () => {
  return (
    <footer className='app-footer'>
      <Container>
        <Row>
          <Col md={5} className='mb-4'>
            <h5>
              <i className='fas fa-bolt mr-2'></i>ProShop
            </h5>
            <p>
              The best electronics at the best prices. Fast shipping, secure
              payment and friendly support.
            </p>
            <div className='socials'>
              <a href='#!' aria-label='facebook'>
                <i className='fab fa-facebook-f'></i>
              </a>
              <a href='#!' aria-label='instagram'>
                <i className='fab fa-instagram'></i>
              </a>
              <a href='#!' aria-label='twitter'>
                <i className='fab fa-twitter'></i>
              </a>
            </div>
          </Col>
          <Col xs={6} md={{ span: 3, offset: 1 }}>
            <h5>Shop</h5>
            <Link to='/'>All products</Link>
            <Link to='/cart'>Cart</Link>
          </Col>
          <Col xs={6} md={3}>
            <h5>Account</h5>
            <Link to='/profile'>Profile</Link>
            <Link to='/about'>About us</Link>
            <Link to='/faq'>FAQ</Link>
            <Link to='/contact'>Contact</Link>
            <Link to='/login'>Sign in</Link>
          </Col>
        </Row>
        <div className='footer-bottom'>
          Copyright &copy; {new Date().getFullYear()} ProShop. All rights
          reserved.
        </div>
      </Container>
    </footer>
  )
}

export default Footer
