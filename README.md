# Product Admin Dashboard

A responsive product management dashboard built with Next.js, React, Axios, and DummyJSON.

## Project Overview

This project is a responsive product admin dashboard that allows authenticated users to manage products.

### Main Features

- User login and logout
- Protected product pages
- Product listing
- Search with debounce
- Category filtering
- Price, rating, and title sorting
- Stock filtering
- Pagination with page size selection
- Responsive desktop and mobile UI
- Product details
- Add product
- Edit product
- Delete product
- Loading, error, empty, and retry states
- URL-based search, filters, sorting, and pagination

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Completed Features

- [x] Login with DummyJSON authentication
- [x] Protected routes
- [x] Logout
- [x] Product listing
- [x] Search with debounce
- [x] Search race-condition handling
- [x] Category filtering
- [x] Stock filtering
- [x] Sorting by price, rating, and title
- [x] Pagination with 10, 20, and 50 items
- [x] Product details page
- [x] Add product
- [x] Edit product
- [x] Delete product with confirmation
- [x] Form validation
- [x] Loading, error, empty, and retry states
- [x] Responsive desktop and mobile design
- [x] URL-based search, filters, sorting, and pagination
- [x] Axios API setup with interceptors
- [x] Duplicate-click protection for login and mutations