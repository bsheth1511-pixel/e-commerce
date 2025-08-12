import { BrowserRouter as Router, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Orders from './pages/Orders';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <nav className="navbar navbar-expand-lg navbar-light bg-light px-3">
        <NavLink className="navbar-brand" to="/">ShopApp</NavLink>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink to="/products" className={({ isActive }) => `nav-link ${isActive ? 'active fw-bold' : ''}`}>Products</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/cart" className={({ isActive }) => `nav-link ${isActive ? 'active fw-bold' : ''}`}>Cart</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/orders" className={({ isActive }) => `nav-link ${isActive ? 'active fw-bold' : ''}`}>Orders</NavLink>
            </li>
          </ul>
        </div>
      </nav>

      <div className="container mt-4">
        <Routes>
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;