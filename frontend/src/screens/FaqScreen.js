import React, { useState } from 'react'
import Meta from '../components/Meta'

const faqs = [
  ['How long does shipping take?', 'Most orders are delivered within 2–5 business days after payment.'],
  ['What payment methods do you accept?', 'We accept PayPal and major credit/debit cards through PayPal checkout.'],
  ['Can I return a product?', 'Yes. You can return unused items within 30 days of delivery for a full refund.'],
  ['How do I track my order?', 'Sign in, open your Profile and click the order to see its payment and delivery status.'],
  ['Are the products genuine?', 'Yes. All products come from authorized brands and distributors with warranty.'],
  ['Do I need an account to buy?', 'Yes, you need to sign in or register so we can keep your orders in one place.'],
]

const FaqScreen = () => {
  const [open, setOpen] = useState(0)
  return (
    <>
      <Meta title='FAQ | ProShop' />
      <div className='section-header'>
        <div>
          <h1>Frequently asked questions</h1>
          <p>Quick answers to common questions</p>
        </div>
      </div>
      <div className='faq-list'>
        {faqs.map(([q, a], i) => (
          <div key={q} className={`faq-item ${open === i ? 'open' : ''}`}>
            <button type='button' onClick={() => setOpen(open === i ? -1 : i)}>
              {q}
              <i className='fas fa-chevron-down'></i>
            </button>
            {open === i && <p>{a}</p>}
          </div>
        ))}
      </div>
    </>
  )
}

export default FaqScreen
