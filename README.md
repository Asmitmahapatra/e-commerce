# E-Commerce Platform

A full-stack e-commerce application built with Next.js, MongoDB, and Stripe.

## Features

- Product listings
- Shopping cart
- User authentication
- Payment processing with Stripe
- Order management
- Admin dashboard

## Setup

1. Install dependencies: `npm install`
2. Set up MongoDB and update `.env.local` with `MONGODB_URI`
3. Set up Stripe keys in `.env.local`
4. Run the development server: `npm run dev`

## Usage

- Register/Login at `/register` and `/login`
- Browse products on the home page
- View product details at `/product/[id]`
- Add to cart and checkout at `/cart` and `/checkout`
- View orders at `/orders`
- Admin can add products at `/admin`

Note: Replace placeholder values in `.env.local` with actual MongoDB URI and Stripe keys.
