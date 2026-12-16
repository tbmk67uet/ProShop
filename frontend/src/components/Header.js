import React from 'react'
import { Route } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { LinkContainer } from 'react-router-bootstrap'
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap'
import SearchBox from './SearchBox'
import { logout } from '../actions/userActions'

const Header = () => {
  const dispatch = useDispatch()

  const userLogin = useSelector((state) => state.userLogin)
  const { userInfo } = userLogin

  const cart = useSelector((state) => state.cart)
  const cartCount = cart.cartItems.reduce((acc, item) => acc + Number(item.qty), 0)

  const logoutHandler = () => {
    dispatch(logout())
  }

  return (
    <header className='app-navbar'>
      <Navbar expand='lg' collapseOnSelect className='p-0'>
        <Container>
          <LinkContainer to='/'>
            <Navbar.Brand>
              <span className='brand-logo'>
                <i className='fas fa-bolt'></i>
              </span>
              ProShop
            </Navbar.Brand>
          </LinkContainer>
          <Navbar.Toggle aria-controls='basic-navbar-nav' />
          <Navbar.Collapse id='basic-navbar-nav'>
            <Route render={({ history }) => <SearchBox history={history} />} />
            <Nav className='ml-auto align-items-lg-center'>
              <LinkContainer to='/about'>
                <Nav.Link>About</Nav.Link>
              </LinkContainer>
              <LinkContainer to='/faq'>
                <Nav.Link>FAQ</Nav.Link>
              </LinkContainer>
              <LinkContainer to='/contact'>
                <Nav.Link>Contact</Nav.Link>
              </LinkContainer>
              <LinkContainer to='/cart'>
                <Nav.Link>
                  <i className='fas fa-shopping-bag mr-1'></i> Cart
                  {cartCount > 0 && <span className='cart-badge'>{cartCount}</span>}
                </Nav.Link>
              </LinkContainer>
              {userInfo ? (
                <NavDropdown
                  title={
                    <span>
                      <i className='far fa-user-circle mr-1'></i> {userInfo.name}
                    </span>
                  }
                  id='username'
                  alignRight
                >
                  <LinkContainer to='/profile'>
                    <NavDropdown.Item>
                      <i className='far fa-id-badge mr-2'></i>Profile
                    </NavDropdown.Item>
                  </LinkContainer>
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={logoutHandler}>
                    <i className='fas fa-sign-out-alt mr-2'></i>Logout
                  </NavDropdown.Item>
                </NavDropdown>
              ) : (
                <LinkContainer to='/login'>
                  <Nav.Link>
                    <i className='far fa-user mr-1'></i> Sign In
                  </Nav.Link>
                </LinkContainer>
              )}
              {userInfo && userInfo.isAdmin && (
                <NavDropdown
                  title={
                    <span>
                      <i className='fas fa-sliders-h mr-1'></i> Admin
                    </span>
                  }
                  id='adminmenu'
                  alignRight
                >
                  <LinkContainer to='/admin/dashboard'>
                    <NavDropdown.Item>
                      <i className='fas fa-chart-pie mr-2'></i>Dashboard
                    </NavDropdown.Item>
                  </LinkContainer>
                  <LinkContainer to='/admin/userlist'>
                    <NavDropdown.Item>
                      <i className='fas fa-users mr-2'></i>Users
                    </NavDropdown.Item>
                  </LinkContainer>
                  <LinkContainer to='/admin/productlist'>
                    <NavDropdown.Item>
                      <i className='fas fa-box mr-2'></i>Products
                    </NavDropdown.Item>
                  </LinkContainer>
                  <LinkContainer to='/admin/orderlist'>
                    <NavDropdown.Item>
                      <i className='fas fa-receipt mr-2'></i>Orders
                    </NavDropdown.Item>
                  </LinkContainer>
                </NavDropdown>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  )
}

export default Header
