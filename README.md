# 🛍️ Product Admin Dashboard

<p align="center">
  <a href="https://productadmin-dashboard.netlify.app/login">
    <img src="https://img.shields.io/badge/Live%20Demo-View%20Dashboard-blue?style=for-the-badge" alt="Live Demo"/>
  </a>
</p>

A responsive **Product Admin Dashboard** built using Next.js, React, Axios, and DummyJSON API. This application provides an interface for managing products with authentication, search, filtering, sorting, pagination, and CRUD operations.

🌐 **Live Demo:** [Product Admin Dashboard](https://productadmin-dashboard.netlify.app/login)

## 📌 Project Overview

The Product Admin Dashboard is designed to simplify product management through a responsive and user-friendly interface.

Authenticated users can view, search, filter, sort, add, edit, and delete products.

## 🚀 Key Features

- **Authentication:** User login and logout.
- **Protected Routes:** Restricts access to product pages.
- **Product Management:** View and manage product information.
- **Search:** Debounced product search.
- **Category Filtering:** Filter products by category.
- **Sorting:** Sort by price, rating, and title.
- **Stock Filtering:** Filter products based on availability.
- **Pagination:** Select 10, 20, or 50 products per page.
- **Product Details:** View individual product information.
- **CRUD Operations:** Add, edit, and delete products.
- **Form Validation:** Validate product input.
- **Error Handling:** Loading, error, empty, and retry states.
- **Responsive Design:** Desktop and mobile-friendly interface.
- **URL State Management:** Search, filters, sorting, and pagination reflected in the URL.
- **Axios Interceptors:** Centralized API request and response handling.
- **Duplicate-Click Protection:** Prevents repeated login and mutation submissions.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Next.js | React framework |
| React.js | UI development |
| JavaScript | Application logic |
| Axios | API integration |
| DummyJSON | Product and authentication API |
| CSS | Responsive styling |
| Git & GitHub | Version control |

## 🖥️ Project Preview

**Live Application:** [Open Product Admin Dashboard](https://productadmin-dashboard.netlify.app/login)

Add your screenshots below:

### Login Page

![Login Page](screenshots/login.png)

### Product Dashboard

![Product Dashboard](screenshots/dashboard.png)

### Product Management

![Product Management](screenshots/products.png)

## 📂 Project Structure

```text
Product-Admin-Dashboard/
│
├── app/
│   ├── login/
│   ├── products/
│   ├── layout.js
│   └── page.js
│
├── components/
│
├── public/
│
├── services/
│
├── package.json
├── package-lock.json
└── README.md
```

*Note: The structure above is a simplified overview. Actual folders may differ.*

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd Product-Admin-Dashboard
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in browser

Visit:

```text
http://localhost:3000
```

## 🔗 API Integration

This project uses the [DummyJSON API](https://dummyjson.com/) for:

- User authentication
- Product listing
- Product search
- Category filtering
- Product details
- Product creation, updating, and deletion

## 📚 Concepts Practiced

- Next.js application development
- React components and state management
- API integration using Axios
- Authentication and protected routes
- Debouncing and race-condition handling
- CRUD operations
- URL search parameters
- Pagination and filtering
- Form validation
- Responsive UI development
- Error and loading state management

## 👩‍💻 Developer

**Almas Bagwan**

Aspiring Software Developer | Frontend Developer | Data Analytics Learner

- GitHub: [Almas-18](https://github.com/Almas-18)
- Live Project: [Product Admin Dashboard](https://productadmin-dashboard.netlify.app/login)

---

<p align="center">
  Made with ❤️ by Almas Bagwan
</p>
