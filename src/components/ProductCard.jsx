import { useDispatch, useSelector } from 'react-redux';
import { addOne, selectInCart } from '../features/cart/cartSlice';

export default function ProductCard({ plant }) {
  const inCart = useSelector(selectInCart(plant.id));
  const dispatch = useDispatch();

  return (
    <div className="card">
      <img src={plant.img} alt={plant.name} />
      <h3>{plant.name}</h3>
      <p>${plant.price.toFixed(2)}</p>
      <button disabled={inCart} onClick={() => dispatch(addOne(plant))} aria-disabled={inCart}>
        {inCart ? 'Added' : 'Add to Cart'}
      </button>
    </div>
  );
}
