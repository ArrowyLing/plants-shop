import { useDispatch, useSelector } from 'react-redux';
import { selectCartItems, selectCartCount, selectCartTotal, inc, dec, removeItem } from '../features/cart/cartSlice';
import { Link } from 'react-router-dom';

export default function Cart() {
  const items = useSelector(selectCartItems);
  const totalCount = useSelector(selectCartCount);
  const totalCost = useSelector(selectCartTotal);
  const dispatch = useDispatch();

  return (
    <section className="cart">
      <h1>Shopping Cart</h1>

      <div className="cart-summary">
        <p>Total items: <strong>{totalCount}</strong></p>
        <p>Total cost: <strong>${totalCost.toFixed(2)}</strong></p>
      </div>

      <ul className="cart-list">
        {items.map(item => (
          <li key={item.id} className="cart-row">
            <img src={item.img} alt={item.name} />
            <div className="info">
              <h3>{item.name}</h3>
              <p>Unit: ${item.price.toFixed(2)}</p>
            </div>
            <div className="qty-controls">
              <button onClick={() => dispatch(dec(item.id))}>−</button>
              <span>{item.qty}</span>
              <button onClick={() => dispatch(inc(item.id))}>+</button>
            </div>
            <button className="delete" onClick={() => dispatch(removeItem(item.id))}>Delete</button>
          </li>
        ))}
      </ul>

      <div className="cart-actions">
        <button onClick={() => alert('Checkout: Coming Soon!')}>Checkout</button>
        <Link className="btn" to="/products">Continue Shopping</Link>
      </div>
    </section>
  );
}
