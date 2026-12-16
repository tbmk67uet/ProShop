import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { Row, Col } from 'react-bootstrap'
import { useSelector } from 'react-redux'
import Loader from '../components/Loader'
import Message from '../components/Message'
import Meta from '../components/Meta'

const money = (n) =>
  '$' + Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 2 })

const StatCard = ({ icon, label, value, hint, color }) => (
  <div className='dash-card'>
    <span className='dash-icon' style={{ background: color + '1a', color }}>
      <i className={`fas ${icon}`}></i>
    </span>
    <div>
      <div className='dash-label'>{label}</div>
      <div className='dash-value'>{value}</div>
      {hint && <div className='dash-hint'>{hint}</div>}
    </div>
  </div>
)

const BarChart = ({ data, valueKey, format }) => {
  const max = Math.max(...data.map((d) => d[valueKey]), 1)
  return (
    <div className='bar-chart'>
      {data.map((d) => (
        <div className='bar-col' key={d.date} title={`${d.date}: ${format(d[valueKey])}`}>
          <div className='bar-track'>
            <div
              className='bar'
              style={{ height: `${(d[valueKey] / max) * 100}%` }}
            ></div>
          </div>
          <span>{d.date.slice(8)}</span>
        </div>
      ))}
    </div>
  )
}

const DashboardScreen = ({ history }) => {
  const userLogin = useSelector((state) => state.userLogin)
  const { userInfo } = userLogin

  const [stats, setStats] = useState(null)
  const [error, setError] = useState('')
  const [metric, setMetric] = useState('revenue')

  useEffect(() => {
    if (!userInfo || !userInfo.isAdmin) {
      history.push('/login')
      return
    }
    axios
      .get('/api/orders/stats', {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      })
      .then(({ data }) => setStats(data))
      .catch((e) =>
        setError(e.response && e.response.data.message ? e.response.data.message : e.message)
      )
  }, [history, userInfo])

  if (error) return <Message variant='danger'>{error}</Message>
  if (!stats) return <Loader />

  const periodRevenue = stats.salesByDay.reduce((a, d) => a + d.revenue, 0)
  const periodOrders = stats.salesByDay.reduce((a, d) => a + d.orders, 0)
  const topMax = Math.max(...stats.topProducts.map((p) => p.qty), 1)

  return (
    <>
      <Meta title='Dashboard | ProShop' />
      <div className='section-header'>
        <div>
          <h1>Dashboard</h1>
          <p>Revenue and order overview</p>
        </div>
      </div>

      <Row>
        <Col sm={6} lg={3}><StatCard icon='fa-dollar-sign' label='Total revenue' value={money(stats.totalRevenue)} hint='Paid orders only' color='#4f46e5' /></Col>
        <Col sm={6} lg={3}><StatCard icon='fa-receipt' label='Total orders' value={stats.totalOrders} hint={`${stats.paidOrders} paid`} color='#0ea5e9' /></Col>
        <Col sm={6} lg={3}><StatCard icon='fa-chart-line' label='Avg. order value' value={money(stats.avgOrderValue)} color='#10b981' /></Col>
        <Col sm={6} lg={3}><StatCard icon='fa-truck' label='Delivered' value={stats.deliveredOrders} hint={`${stats.pendingDelivery} awaiting delivery`} color='#f59e0b' /></Col>
      </Row>

      <Row>
        <Col lg={8} className='mb-4'>
          <div className='dash-panel'>
            <div className='dash-panel-head'>
              <div>
                <h3>Last 14 days</h3>
                <p>{money(periodRevenue)} revenue · {periodOrders} orders</p>
              </div>
              <div className='toggle'>
                <button type='button' className={metric === 'revenue' ? 'active' : ''} onClick={() => setMetric('revenue')}>Revenue</button>
                <button type='button' className={metric === 'orders' ? 'active' : ''} onClick={() => setMetric('orders')}>Orders</button>
              </div>
            </div>
            <BarChart
              data={stats.salesByDay}
              valueKey={metric}
              format={metric === 'revenue' ? money : (n) => `${n} orders`}
            />
          </div>
        </Col>
        <Col lg={4} className='mb-4'>
          <div className='dash-panel'>
            <h3>Order status</h3>
            {[
              ['Awaiting payment', stats.pendingPayment, '#ef4444'],
              ['Awaiting delivery', stats.pendingDelivery, '#f59e0b'],
              ['Delivered', stats.deliveredOrders, '#10b981'],
            ].map(([label, n, color]) => (
              <div className='status-row' key={label}>
                <div className='d-flex justify-content-between'>
                  <span>{label}</span>
                  <strong>{n}</strong>
                </div>
                <div className='progress-track'>
                  <div style={{ width: `${stats.totalOrders ? (n / stats.totalOrders) * 100 : 0}%`, background: color }}></div>
                </div>
              </div>
            ))}
            <div className='dash-mini'>
              <span><i className='fas fa-box mr-1'></i>{stats.productCount} products</span>
              <span><i className='fas fa-users mr-1'></i>{stats.userCount} users</span>
            </div>
          </div>
        </Col>
      </Row>

      <Row>
        <Col lg={5} className='mb-4'>
          <div className='dash-panel'>
            <h3>Top selling products</h3>
            {stats.topProducts.length === 0 && <p className='text-muted'>No sales yet.</p>}
            {stats.topProducts.map((p) => (
              <div className='top-row' key={p._id}>
                <img src={p.image} alt={p.name} />
                <div className='flex-fill'>
                  <div className='top-name'>{p.name}</div>
                  <div className='progress-track'>
                    <div style={{ width: `${(p.qty / topMax) * 100}%`, background: 'var(--primary)' }}></div>
                  </div>
                </div>
                <div className='text-right'>
                  <strong>{p.qty} sold</strong>
                  <div className='dash-hint'>{money(p.revenue)}</div>
                </div>
              </div>
            ))}
          </div>
        </Col>
        <Col lg={7} className='mb-4'>
          <div className='dash-panel'>
            <div className='dash-panel-head'>
              <h3>Recent orders</h3>
              <Link to='/admin/orderlist'>View all</Link>
            </div>
            <table className='table table-sm mb-0'>
              <thead>
                <tr><th>Customer</th><th>Date</th><th>Total</th><th>Status</th><th></th></tr>
              </thead>
              <tbody>
                {stats.recentOrders.map((o) => (
                  <tr key={o._id}>
                    <td>{o.user ? o.user.name : 'Deleted user'}</td>
                    <td>{o.createdAt.substring(0, 10)}</td>
                    <td>{money(o.totalPrice)}</td>
                    <td>
                      <span className={`badge ${o.isDelivered ? 'badge-success' : o.isPaid ? 'badge-warning' : 'badge-danger'}`}>
                        {o.isDelivered ? 'Delivered' : o.isPaid ? 'Paid' : 'Unpaid'}
                      </span>
                    </td>
                    <td><Link to={`/order/${o._id}`}>Details</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Col>
      </Row>
    </>
  )
}

export default DashboardScreen
