import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <section className="landing">
      <div className="overlay">
        <h1>GreenNest</h1>
        <p>We curate healthy, beginner-friendly houseplants to brighten your home and purify air.</p>
        <Link className="btn" to="/products">Get Started</Link>
      </div>
    </section>
  );
}
