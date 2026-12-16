import React, { useState } from 'react'
import { Row, Col, Form, Button } from 'react-bootstrap'
import Meta from '../components/Meta'
import Message from '../components/Message'

const ContactScreen = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submitHandler = (e) => {
    e.preventDefault()
    // Demo only: no backend endpoint yet, the message is not stored or emailed.
    setSent(true)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <>
      <Meta title='Contact | ProShop' />
      <div className='section-header'>
        <div>
          <h1>Contact us</h1>
          <p>Questions about an order or a product? Send us a message.</p>
        </div>
      </div>
      <Row>
        <Col lg={7} className='mb-4'>
          <div className='form-card mt-0'>
            {sent && <Message variant='success'>Thanks! We will get back to you soon.</Message>}
            <Form onSubmit={submitHandler}>
              <Row>
                <Col md={6}>
                  <Form.Group controlId='cname'>
                    <Form.Label>Name</Form.Label>
                    <Form.Control required value={form.name} onChange={update('name')} placeholder='Your name' />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group controlId='cemail'>
                    <Form.Label>Email</Form.Label>
                    <Form.Control required type='email' value={form.email} onChange={update('email')} placeholder='you@example.com' />
                  </Form.Group>
                </Col>
              </Row>
              <Form.Group controlId='csubject'>
                <Form.Label>Subject</Form.Label>
                <Form.Control required value={form.subject} onChange={update('subject')} placeholder='How can we help?' />
              </Form.Group>
              <Form.Group controlId='cmessage'>
                <Form.Label>Message</Form.Label>
                <Form.Control required as='textarea' rows={5} value={form.message} onChange={update('message')} placeholder='Write your message...' />
              </Form.Group>
              <Button type='submit' variant='primary'>
                <i className='fas fa-paper-plane mr-2'></i>Send message
              </Button>
            </Form>
          </div>
        </Col>
        <Col lg={5}>
          {[
            ['fa-envelope', 'Email', 'support@proshop.example'],
            ['fa-phone-alt', 'Phone', '+84 123 456 789'],
            ['fa-map-marker-alt', 'Address', '123 Tech Street, Ho Chi Minh City'],
            ['fa-clock', 'Hours', 'Mon – Sat, 8:00 – 18:00'],
          ].map(([icon, title, text]) => (
            <div key={title} className='contact-item'>
              <span className='info-icon'><i className={`fas ${icon}`}></i></span>
              <div>
                <strong>{title}</strong>
                <div className='text-muted'>{text}</div>
              </div>
            </div>
          ))}
        </Col>
      </Row>
    </>
  )
}

export default ContactScreen
