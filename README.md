# NexusMarket

## What is this project?

**NexusMarket** is an online fashion store - a full-stack e-commerce web app where users can browse clothing, add items to a cart or wishlist, and pay online.

Think of it like a simplified clothing website (similar in idea to a small online boutique):

1. A shopper opens the website in the browser.
2. They explore products by category (Men, Women, Kids, Featured).
3. They can search, save favorites, and add items to the cart.
4. At checkout, the app talks to a payment provider (**Chapa**) so the shopper can pay in Ethiopian Birr (ETB).

This project is built as two connected parts:

| Part | Folder | Role |
| --- | --- | --- |
| **Frontend (storefront)** | `client/` | What users see and click - pages, buttons, cart UI |
| **Backend (API)** | `server/` | Handles product data, image uploads, and payment setup |

---

## What can a user do?

- **Browse the home page** - promotional landing section, featured categories, and featured products
- **Shop by category** - Men, Women, Kids, and Featured collections
- **Open a product page** - see details like price, size, color, description, and related items
- **Search** - look up products from the catalog
- **Wishlist** - save items for later
- **Cart** - add/remove items and see a running total
- **Account UI** - login, register, and account/profile screens
- **Checkout** - start a Chapa payment for the cart total

---

## How the app works (simple flow)

```
Browser (React app on port 3000)
        |
        |  loads product lists / sends checkout request
        v
Express API (Node server on port 5000)
        |
        +---> MongoDB   (stores product documents)
        +---> Chapa API (creates a payment checkout link)
```

1. The **React client** shows the store and keeps cart/wishlist state in the browser.
2. Product information comes from an **items API** backed by **MongoDB**.
3. When the user checks out, the client asks the **local server** to create a payment.
4. The server calls **Chapa**, then the user is redirected to Chapa's checkout page.

> Note: some product-list pages in the client currently call a deployed demo API
> (`https://shema-backend.vercel.app/api/items`). Checkout still uses your local server
> at `http://localhost:5000/api/payment`.

---

## Tech stack

| Area | Tools used | Why |
| --- | --- | --- |
| Frontend | React 18, React Router | Build pages and navigate between them |
| UI | Bootstrap, React Bootstrap, MUI | Layout, buttons, icons, modals |
| HTTP requests | Axios | Talk to the backend / payment API |
| Backend | Node.js + Express | REST API for products and payments |
| Database | MongoDB + Mongoose | Store product records |
| Payments | Chapa | Online payment initialization and verification |
| Dev tools | Create React App, Nodemon | Run the React app and auto-restart the server |

---

## Project structure

```
NexusMarket/
├── README.md
├── client/                 # React storefront (http://localhost:3000)
│   ├── public/
│   └── src/
│       ├── app/            # Main App component and routes shell
│       ├── components/     # UI pieces (Header, Cart, Shop, Landing, etc.)
│       ├── Context/        # Shared state: cart, wishlist, search
│       ├── routes/         # Page-level screens (Home, Item, Category, Search)
│       └── asset/          # Images and brand assets
│
└── server/                 # Express API (http://localhost:5000)
    ├── server.js           # App entry point
    ├── config/db.js        # MongoDB connection
    ├── models/             # Product schema
    ├── controllers/        # Business logic for items and payments
    ├── routes/             # /api/items and /api/payment
    ├── middlewares/        # Image upload handling
    ├── public/             # Served product images
    └── .env.example        # Template for secrets (copy to .env)
```

---

## Prerequisites

Before running the project, install/prepare:

- **Node.js 18+** and **npm**
- A **MongoDB** database (MongoDB Atlas cloud DB is typical)
- A **Chapa** secret key if you want checkout to work

---

## How to run the project

### 1. Clone the repository

```bash
git clone https://github.com/Sairohith070/NexusMarket.git
cd NexusMarket
```

### 2. Set up and start the backend

```bash
cd server
cp .env.example .env
```

Open `server/.env` and fill in your values:

| Variable | Meaning |
| --- | --- |
| `MONGO_URI` | Your MongoDB connection string |
| `PORT` | Server port (use `5000`) |
| `NODE_ENV` | Usually `development` |
| `CHAPA_URL` | Chapa payment initialize URL |
| `CHAPA_AUTH` | Your Chapa secret key |

Then install and run:

```bash
npm install
npm start
# development with auto-reload:
# npm run dev
```

If everything is configured correctly, you should see the server running on port **5000** and a successful MongoDB connection message.

### 3. Set up and start the frontend

Open a second terminal:

```bash
cd client
npm install
npm start
```

The store opens at **http://localhost:3000**.

---

## Backend API (what the server provides)

### Products - `/api/items`

| Method | Path | What it does |
| --- | --- | --- |
| `GET` | `/api/items` | Get all products |
| `POST` | `/api/items` | Add a product (supports image upload) |
| `PUT` | `/api/items/:id` | Update a product |
| `DELETE` | `/api/items/:id` | Delete a product |

Each product can include fields such as name, category, color, type, description, price, sizes, highlights, details, and images.

### Payments - `/api/payment`

| Method | Path | What it does |
| --- | --- | --- |
| `POST` | `/api/payment` | Create a Chapa checkout session from the cart amount |
| `GET` | `/api/payment/verify/:id` | Verify that a payment completed |

---

## Important notes

- **Do not commit secrets.** Keep real keys in `server/.env` only. Use `.env.example` as a safe template.
- **Payments need the local server.** Cart checkout calls `http://localhost:5000/api/payment`.
- **MongoDB must be valid.** If `MONGO_URI` is wrong or the cluster is unreachable, the backend will fail to start.
- **Local vs remote products.** To use your own database for product listings (instead of the demo API), update the Axios URLs in the client to `http://localhost:5000/api/items`.

---

## License

ISC