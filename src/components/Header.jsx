import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../features/cart/cartSlice';

export default function Header() {
  const count = useSelector(selectCartCount);
  const { pathname } = useLocation();

  return (
    <header className="header">
      <nav>
        <Link to="/">Home</Link>
        {pathname !== '/products' && <Link to="/products">Products</Link>}
        {pathname !== '/cart' && <Link to="/cart">Cart</Link>}
      </nav>
      <div className="cart-indicator">🛒 <span>{count}</span></div>
    </header>
  );
}
