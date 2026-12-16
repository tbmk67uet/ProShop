# ProShop eCommerce Platform

> eCommerce platform built with the MERN stack & Redux.

## Features

- Full featured shopping cart
- Product search, filtering (category, price range, in-stock), sorting & pagination
- Product reviews and ratings
- Top products carousel
- User profile with order history & unpaid order cancellation
- Admin dashboard (revenue, orders, 14-day chart, top selling products)
- Admin product, user, and order management
- Mark orders as delivered option
- Checkout process (shipping, payment method, order summary)
- PayPal / credit card integration
- About, FAQ, and Contact pages
- Database seeder (products & users)

## Usage

### Env Variables

Create a `.env` file in the root directory and add the following:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
PAYPAL_CLIENT_ID=your_paypal_client_id
```

### Install Dependencies (frontend & backend)

```bash
npm install
cd frontend
npm install
```

### Run

```bash
# Run frontend (:3000) & backend (:5000)
npm run dev

# Run backend only
npm run server
```

### Build

```bash
# Create frontend production build
cd frontend
npm run build
```

### Seed Database

```bash
# Import sample data (replaces existing data)
npm run data:import

# Append only new sample products without deleting existing data
node backend/seeder.js -a

# Destroy all data
npm run data:destroy
```

Sample accounts:

- **Admin:** `admin@example.com` / `123456`
- **Customer:** `john@example.com` / `123456`
- **Customer:** `jane@example.com` / `123456`
