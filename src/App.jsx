import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { INITIAL_PRODUCTS } from './data/initialProducts';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import WishlistPage from './pages/WishlistPage';
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/AdminPage';

export default function App() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlist, setWishlist] = useState(['prod-1']);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [orders, setOrders] = useState([]);

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const addToCart = (product, selectedModel, selectedColor) => {
    const cartKey = `${product.id}-${selectedModel}-${selectedColor}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          cartKey,
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          selectedModel,
          selectedColor,
          quantity: 1,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const handleQuickAdd = (product) => {
    const firstAvailable =
      product.compatibleModels.find((m) => m.stock > 0) || product.compatibleModels[0];
    if (!firstAvailable || firstAvailable.stock <= 0) return;
    addToCart(
      product,
      firstAvailable.model,
      product.colors[0]?.name || 'Standart'
    );
  };

  const updateCartQty = (cartKey, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeCartItem = (cartKey) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleSubmitOrder = (orderData) => {
    const newOrder = {
      id: 'ORD-' + Date.now(),
      ...orderData,
      status: 'New',
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => [newOrder, ...prev]);

    // Ombordagi qoldiqni kamaytirish
    setProducts((prevProducts) =>
      prevProducts.map((prod) => {
        const orderedItems = orderData.items.filter((i) => i.productId === prod.id);
        if (orderedItems.length === 0) return prod;
        return {
          ...prod,
          compatibleModels: prod.compatibleModels.map((m) => {
            const match = orderedItems.find((i) => i.selectedModel === m.model);
            return match
              ? { ...m, stock: Math.max(0, m.stock - match.quantity) }
              : m;
          }),
        };
      })
    );
    setCart([]);
  };

  const handleAddProduct = (newProduct) => {
    setProducts((prev) => [newProduct, ...prev]);
  };

  const handleDeleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleUpdateOrderStatus = (orderId, status) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          wishlistCount={wishlist.length}
          cartCount={totalCartItems}
          onOpenCart={() => setIsCartOpen(true)}
          isAdmin={Boolean(adminUser)}
        />

        <div className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  products={products}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  searchQuery={searchQuery}
                  wishlist={wishlist}
                  onToggleWishlist={toggleWishlist}
                  onQuickAdd={handleQuickAdd}
                />
              }
            />
            <Route
              path="/product/:id"
              element={
                <ProductDetailPage
                  products={products}
                  wishlist={wishlist}
                  onToggleWishlist={toggleWishlist}
                  onAddToCart={addToCart}
                />
              }
            />
            <Route
              path="/wishlist"
              element={
                <WishlistPage
                  products={products}
                  wishlist={wishlist}
                  onToggleWishlist={toggleWishlist}
                  onQuickAdd={handleQuickAdd}
                />
              }
            />
            <Route
              path="/login"
              element={<LoginPage onLoginSuccess={(user) => setAdminUser(user)} />}
            />
            <Route
              path="/admin"
              element={
                adminUser ? (
                  <AdminPage
                    products={products}
                    orders={orders}
                    onAddProduct={handleAddProduct}
                    onDeleteProduct={handleDeleteProduct}
                    onUpdateOrderStatus={handleUpdateOrderStatus}
                    onLogout={() => setAdminUser(null)}
                  />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />
          </Routes>
        </div>

        <Footer />

        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cart={cart}
          onUpdateQty={updateCartQty}
          onRemoveItem={removeCartItem}
          onSubmitOrder={handleSubmitOrder}
        />
      </div>
    </BrowserRouter>
  );
}
