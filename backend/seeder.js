import mongoose from 'mongoose'
import dotenv from 'dotenv'
import colors from 'colors'
import users from './data/users.js'
import products from './data/products.js'
import User from './models/userModel.js'
import Product from './models/productModel.js'
import Order from './models/orderModel.js'
import connectDB from './config/db.js'

dotenv.config()

connectDB()

const importData = async () => {
  try {
    await Order.deleteMany()
    await Product.deleteMany()
    await User.deleteMany()

    const createdUsers = await User.insertMany(users)

    const adminUser = createdUsers[0]._id

    const sampleProducts = products.map((product) => {
      return { ...product, user: adminUser }
    })

    await Product.insertMany(sampleProducts)

    console.log('Data Imported!'.green.inverse)
    process.exit()
  } catch (error) {
    console.error(`${error}`.red.inverse)
    process.exit(1)
  }
}

const destroyData = async () => {
  try {
    await Order.deleteMany()
    await Product.deleteMany()
    await User.deleteMany()

    console.log('Data Destroyed!'.red.inverse)
    process.exit()
  } catch (error) {
    console.error(`${error}`.red.inverse)
    process.exit(1)
  }
}

const appendProducts = async () => {
  try {
    let adminUser = await User.findOne({ isAdmin: true })
    if (!adminUser) {
      const createdUsers = await User.insertMany(users)
      adminUser = createdUsers[0]
    }

    const existing = await Product.find({}, 'name')
    const existingNames = new Set(existing.map((p) => p.name))

    const newProducts = products
      .filter((product) => !existingNames.has(product.name))
      .map((product) => ({ ...product, user: adminUser._id }))

    if (newProducts.length > 0) {
      await Product.insertMany(newProducts)
      console.log(`${newProducts.length} New Products Added!`.green.inverse)
    } else {
      console.log('No new products to add.'.yellow.inverse)
    }

    process.exit()
  } catch (error) {
    console.error(`${error}`.red.inverse)
    process.exit(1)
  }
}

if (process.argv[2] === '-d') {
  destroyData()
} else if (process.argv[2] === '-a') {
  appendProducts()
} else {
  importData()
}
