import { plants, categories } from '../data/plants';
import ProductCard from '../components/ProductCard';

export default function Products() {
  return (
    <section className="products">
      <h1>Our Plants</h1>
      {categories.map((cat) => (
        <div key={cat} className="group">
          <h2>{cat}</h2>
          <div className="grid">
            {plants.filter(p => p.category === cat).map(p => (
              <ProductCard key={p.id} plant={p} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
