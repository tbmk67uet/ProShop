import asyncHandler from 'express-async-handler'
import Order from '../models/orderModel.js'
import Product from '../models/productModel.js'
import User from '../models/userModel.js'

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const addOrderItems = asyncHandler(async (req, res) => {
  const {
    orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
  } = req.body

  if (orderItems && orderItems.length === 0) {
    res.status(400)
    throw new Error('No order items')
    return
  } else {
    const order = new Order({
      orderItems,
      user: req.user._id,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
    })

    const createdOrder = await order.save()

    res.status(201).json(createdOrder)
  }
})

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate(
    'user',
    'name email'
  )

  if (order) {
    res.json(order)
  } else {
    res.status(404)
    throw new Error('Order not found')
  }
})

// @desc    Update order to paid
// @route   GET /api/orders/:id/pay
// @access  Private
const updateOrderToPaid = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id)

  if (order) {
    if (order.isCancelled) {
      res.status(400)
      throw new Error('Order has been cancelled')
    }
    order.isPaid = true
    order.paidAt = Date.now()
    order.paymentResult = {
      id: req.body.id,
      status: req.body.status,
      update_time: req.body.update_time,
      email_address: req.body.payer.email_address,
    }

    const updatedOrder = await order.save()

    res.json(updatedOrder)
  } else {
    res.status(404)
    throw new Error('Order not found')
  }
})

// @desc    Update order to delivered
// @route   GET /api/orders/:id/deliver
// @access  Private/Admin
const updateOrderToDelivered = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id)

  if (order) {
    if (order.isCancelled) {
      res.status(400)
      throw new Error('Order has been cancelled')
    }
    order.isDelivered = true
    order.deliveredAt = Date.now()

    const updatedOrder = await order.save()

    res.json(updatedOrder)
  } else {
    res.status(404)
    throw new Error('Order not found')
  }
})

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id })
  res.json(orders)
})

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
const getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({}).populate('user', 'id name')
  res.json(orders)
})

// @desc    Cancel an unpaid order
// @route   PUT /api/orders/:id/cancel
// @access  Private (owner or admin)
const cancelOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id)

  if (!order) {
    res.status(404)
    throw new Error('Order not found')
  }

  const isOwner = order.user.toString() === req.user._id.toString()
  if (!isOwner && !req.user.isAdmin) {
    res.status(403)
    throw new Error('Not authorized to cancel this order')
  }
  if (order.isCancelled) {
    res.status(400)
    throw new Error('Order is already cancelled')
  }
  if (order.isPaid) {
    res.status(400)
    throw new Error('Paid orders cannot be cancelled')
  }

  order.isCancelled = true
  order.cancelledAt = Date.now()
  const updatedOrder = await order.save()
  res.json(updatedOrder)
})

// @desc    Get dashboard statistics
// @route   GET /api/orders/stats
// @access  Private/Admin
const getOrderStats = asyncHandler(async (req, res) => {
  const days = 14
  const since = new Date()
  since.setHours(0, 0, 0, 0)
  since.setDate(since.getDate() - (days - 1))

  const [totals] = await Order.aggregate([
    { $match: { isCancelled: { $ne: true } } },
    {
      $group: {
        _id: null,
        orders: { $sum: 1 },
        revenue: { $sum: { $cond: ['$isPaid', '$totalPrice', 0] } },
        paid: { $sum: { $cond: ['$isPaid', 1, 0] } },
        delivered: { $sum: { $cond: ['$isDelivered', 1, 0] } },
      },
    },
  ])

  const daily = await Order.aggregate([
    { $match: { createdAt: { $gte: since }, isCancelled: { $ne: true } } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        orders: { $sum: 1 },
        revenue: { $sum: { $cond: ['$isPaid', '$totalPrice', 0] } },
      },
    },
  ])
  const dailyMap = {}
  daily.forEach((d) => (dailyMap[d._id] = d))
  const salesByDay = []
  for (let i = 0; i < days; i++) {
    const d = new Date(since)
    d.setDate(since.getDate() + i)
    const key = [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, '0'),
      String(d.getDate()).padStart(2, '0'),
    ].join('-')
    salesByDay.push({
      date: key,
      orders: dailyMap[key] ? dailyMap[key].orders : 0,
      revenue: dailyMap[key] ? dailyMap[key].revenue : 0,
    })
  }

  const topProducts = await Order.aggregate([
    { $match: { isPaid: true, isCancelled: { $ne: true } } },
    { $unwind: '$orderItems' },
    {
      $group: {
        _id: '$orderItems.product',
        name: { $first: '$orderItems.name' },
        image: { $first: '$orderItems.image' },
        qty: { $sum: '$orderItems.qty' },
        revenue: {
          $sum: { $multiply: ['$orderItems.qty', '$orderItems.price'] },
        },
      },
    },
    { $sort: { qty: -1 } },
    { $limit: 5 },
  ])

  const recentOrders = await Order.find({})
    .sort({ createdAt: -1 })
    .limit(6)
    .populate('user', 'name')

  const [productCount, userCount] = await Promise.all([
    Product.countDocuments(),
    User.countDocuments(),
  ])

  const t = totals || { orders: 0, revenue: 0, paid: 0, delivered: 0 }
  res.json({
    totalOrders: t.orders,
    cancelledOrders: await Order.countDocuments({ isCancelled: true }),
    totalRevenue: t.revenue,
    paidOrders: t.paid,
    deliveredOrders: t.delivered,
    pendingPayment: t.orders - t.paid,
    pendingDelivery: t.paid - t.delivered,
    avgOrderValue: t.paid ? t.revenue / t.paid : 0,
    productCount,
    userCount,
    salesByDay,
    topProducts,
    recentOrders,
  })
})

export {
  cancelOrder,
  getOrderStats,
  addOrderItems,
  getOrderById,
  updateOrderToPaid,
  updateOrderToDelivered,
  getMyOrders,
  getOrders,
}
