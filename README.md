# Coffee R Us: Admin Portal

A React single page application for an e-commerce coffee store. Customers can browse and search products, and an administrator can add new products and edit prices. Data is stored in a simulated backend using json-server.

## Features

- Landing page describing the store
- Shop page with a product grid, live search and origin filter
- Product detail page for each coffee (`/shop/:id`)
- Admin Portal with a form to add products (POST) and an editor to change prices (PATCH)
- Changes persist in `db.json` after a page refresh
- Responsive layout: the sidebar stacks above the grid on small screens
- Unit and interaction tests with Vitest and React Testing Library

## Tech Stack

React, Vite, React Router, json-server, Vitest, React Testing Library

## Setup

Requires Node.js (LTS) and npm.

```bash
git clone [git@github.com:fortunewabwile/coffee-admin-portal.git]
cd coffee-admin-portal
npm install
```

## Usage

Run the backend and the app in two separate terminals:

```bash
npm run server   # json-server at http://localhost:6001
npm run dev      # app at http://localhost:5173
```

Run the tests:

```bash
npx vitest run
```
## Live Demo

- Front end (Vercel): https://coffee-admin-portal-beta.vercel.app
- Backend (Render): https://coffee-admin-portal-leox.onrender.com/coffee

## Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/shop` | Shop with search and filter |
| `/shop/:id` | Product detail |
| `/admin` | Admin Portal |

## Project Structure

```
src/
  components/   NavBar, SearchBar, OriginFilter, ProductList, ProductCard,
                AddProductForm, ProductEditor, StatusMessage
  pages/        Home, Shop, ProductDetail, AdminPortal
  context/      ProductsContext.jsx
  hooks/        useProducts.js
  styles/       app.css
  tests/        component and routing tests
db.json         simulated backend
```

## Component Tree and State

### Component tree

```
main.jsx
└── BrowserRouter
    └── ProductsProvider          (calls useProducts, shares data via context)
        └── App
            ├── NavBar            (Home | Shop | Admin Portal)
            └── Routes
                ├── Home                      "/"
                ├── Shop                      "/shop"
                │   ├── StatusMessage         (shown while loading or on error)
                │   ├── SearchBar
                │   ├── OriginFilter
                │   └── ProductList
                │       └── ProductCard       (one per coffee)
                ├── ProductDetail             "/shop/:id"
                │   └── StatusMessage
                └── AdminPortal               "/admin"
                    ├── StatusMessage
                    ├── AddProductForm
                    └── ProductEditor
                        └── EditorRow         (one per coffee)
```

### State

| State | Lives in | Why |
|---|---|---|
| `products`, `loading`, `error` | `useProducts` hook, shared by `ProductsProvider` through context | Shop, ProductDetail and AdminPortal all need the same data |
| `searchTerm` | `Shop` | Only the Shop page uses it |
| `selectedOrigin` | `Shop` | Only the Shop page uses it |
| `form`, `message` | `AddProductForm` | Local to the add form |
| `price`, `status` | `EditorRow` | Each row keeps its own draft price until Save is clicked |
| `id` (route parameter) | `ProductDetail`, read with `useParams` | Comes from the URL |

Filtered products are not stored in state. `Shop` calculates them during render from `products`, `searchTerm` and `selectedOrigin`, so they cannot go out of sync.

### Props

| From | To | Props |
|---|---|---|
| `Shop` | `SearchBar` | `value`, `onChange` |
| `Shop` | `OriginFilter` | `origins`, `selected`, `onSelect` |
| `Shop` | `ProductList` | `products` (already filtered) |
| `ProductList` | `ProductCard` | `product` |
| `ProductEditor` | `EditorRow` | `product` |
| Pages | `StatusMessage` | `loading`, `error` |

### Context

`ProductsContext` provides `products`, `loading`, `error`, `addProduct` (POST) and `updateProduct` (PATCH) to every component through the `useProductsContext` hook.

### Hooks used

- `useState`: search term, origin filter, form fields, draft prices, status messages
- `useEffect`: loads products once on startup, focuses the first form field
- `useContext`: reads shared product data (through `useProductsContext`)
- `useId`: connects form labels to inputs in `SearchBar` and `AddProductForm`
- `useRef`: focuses the Name field in `AddProductForm`
- Custom hook: `useProducts`, which handles GET, POST and PATCH

## Known Limitations

- The Admin Portal has no login, so anyone can open it.
- You can only edit the price, not the name, description or origin.
- There is no delete function.
- Search matches product names only, not descriptions.
- The API address is hard-coded in `src/config.js`, and the app needs json-server running to work.
- Form validation is basic (required fields only).
- The Render backend sleeps when idle, so the first load can take up to a minute.
- Data added or edited on the live site is not permanent and resets when the backend restarts.

## Debugging Notes

I used the browser developer tools and React DevTools to inspect and debug the app.

- **React DevTools (Components tab):** I confirmed the component tree matched my design (`BrowserRouter` > `ProductsProvider` > `App` > `NavBar` and the pages). I checked that `searchTerm` and `selectedOrigin` live in `Shop`, and that the `products` array lives in `ProductsProvider`, as planned.
- **Network tab:** I confirmed that loading `/shop` sends a GET request, adding a product sends a POST request (status 201), and saving a price sends a PATCH request (status 200). I checked the Payload and Response tabs to verify the data sent and received.
- **Simulated failure:** I stopped json-server and reloaded `/shop`. The Network tab showed a failed request, the console logged a "Failed to fetch" error, and the page displayed "Something went wrong: Failed to fetch" instead of crashing. After restarting json-server and reloading, the products loaded normally. This confirmed that the `try/catch` in `useProducts` and the `StatusMessage` component handle backend errors correctly.
- **Refactoring:** After debugging, I moved the API URL into `src/config.js` and replaced repeated loading and error checks with a shared `StatusMessage` component. All 13 tests still passed afterwards.