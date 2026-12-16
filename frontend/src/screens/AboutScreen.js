import React from 'react'
import { Link } from 'react-router-dom'
import { Row, Col } from 'react-bootstrap'
import Meta from '../components/Meta'

const stats = [
  { value: '50K+', label: 'Happy customers' },
  { value: '1,200+', label: 'Products' },
  { value: '48h', label: 'Fast delivery' },
  { value: '4.8/5', label: 'Average rating' },
]

const values = [
  { icon: 'fa-shield-alt', title: 'Genuine products', text: 'Every item is sourced from authorized brands and distributors.' },
  { icon: 'fa-shipping-fast', title: 'Fast shipping', text: 'Orders are packed and shipped quickly, with tracking at every step.' },
  { icon: 'fa-undo', title: 'Easy returns', text: 'Not satisfied? Return within 30 days, no questions asked.' },
  { icon: 'fa-headset', title: 'Friendly support', text: 'Our team is here to help before and after you buy.' },
]

const AboutScreen = () => (
  <>
    <Meta title='About | ProShop' />
    <div className='page-hero'>
      <h1>About ProShop</h1>
      <p>
        We make it simple to find great technology at fair prices — from
        everyday accessories to the latest flagship devices.
      </p>
      <Link to='/' className='btn'>Start shopping</Link>
    </div>

    <Row className='stats-row'>
      {stats.map((s) => (
        <Col key={s.label} xs={6} md={3}>
          <div className='stat-card'>
            <div className='stat-value'>{s.value}</div>
            <div className='stat-label'>{s.label}</div>
          </div>
        </Col>
      ))}
    </Row>

    <div className='section-header'>
      <h1>Why shop with us</h1>
    </div>
    <Row>
      {values.map((v) => (
        <Col key={v.title} md={6} lg={3} className='mb-3'>
          <div className='info-card'>
            <span className='info-icon'><i className={`fas ${v.icon}`}></i></span>
            <h3>{v.title}</h3>
            <p>{v.text}</p>
          </div>
        </Col>
      ))}
    </Row>
  </>
)

export default AboutScreen
