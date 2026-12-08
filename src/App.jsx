import { useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Filters from './components/Filters.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import Cart from './components/Cart.jsx';
import CheckoutForm from './components/CheckoutForm.jsx';
import OrderSuccess from './components/OrderSuccess.jsx';
import useCart from './hooks/useCart.js';
import { PRODUCTS } from './data/products.js';

const DEFAULT_FILTERS = { search: '', category: 'All', sort: 'featured', inStockOnly: false };

export default function App() {
  const cart = useCart();
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [cartOpen, setCartOpen] = useState(false);
  const [view, setView] = useState('shop'); // 'shop' | 'checkout' | 'success'
  const [lastOrder, setLastOrder] = useState(null);

  // Derived list: filter + sort only when inputs change
  const visibleProducts = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(filters.search.toLowerCase());
      const matchesCategory = filters.category === 'All' || p.category === filters.category;
      const matchesStock = !filters.inStockOnly || p.stock > 0;
      return matchesSearch && matchesCategory && matchesStock;
    });

    if (filters.sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (filters.sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (filters.sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [filters]);

  const goToCheckout = () => {
    setCartOpen(false);
    setView('checkout');
  };

  const placeOrder = (customer) => {
    setLastOrder({
      id: 'GH-' + Date.now().toString(36).toUpperCase(),
      customer,
      total: cart.total,
    });
    cart.clearCart();
    setView('success');
  };

  return (
    <>
      <Header cartCount={cart.count} onCartClick={() => setCartOpen(true)} />

      <main className="container">
        {view === 'shop' && (
          <>
            <Filters filters={filters} onChange={setFilters} />
            <ProductGrid products={visibleProducts} cartItems={cart.items} onAdd={cart.addItem} />
          </>
        )}

        {view === 'checkout' &&
          (cart.items.length > 0 ? (
            <CheckoutForm
              total={cart.total}
              itemCount={cart.count}
              onSubmit={placeOrder}
              onBack={() => setView('shop')}
            />
          ) : (
            <p className="panel">Your cart is empty. <button className="link" onClick={() => setView('shop')}>Go back to shop</button></p>
          ))}

        {view === 'success' && lastOrder && (
          <OrderSuccess order={lastOrder} onContinue={() => setView('shop')} />
        )}
      </main>

      <Cart
        open={cartOpen}
        items={cart.items}
        total={cart.total}
        onClose={() => setCartOpen(false)}
        onSetQty={cart.setQty}
        onRemove={cart.removeItem}
        onCheckout={goToCheckout}
      />
    </>
  );
}