# Thinking

## 🛒 Main Features

- Product Catalog (Mock Data)
  - Display a static list of products (hardcoded JSON or local array).
  - Show details: name, image, price, description.
- Cart Management (Local State Only)
  - Add items to cart.
  - Increase/decrease quantity.
  - Remove items.
  - Show subtotal + total.
- Cart Page / Drawer
  - A separate page or side drawer that lists cart items.
  - Badge/indicator showing cart count.
- Checkout (Simulated)
  - A simple form for name, email, address (all local, no backend).
  - On submit → show a “fake confirmation” screen.
- Persistence (Optional)
  - Use localStorage to keep the cart even after a page refresh.

## 👤 User Cases

- Browse Products
  - User opens the app → sees available products from local data.
- Add to Cart
  - User clicks "Add to Cart" → cart badge updates.
- View Cart
  - User opens cart → sees list of selected items.
- Edit Cart
  - User changes quantity or removes item → totals update instantly.
