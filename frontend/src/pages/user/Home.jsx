import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="hero">
      <h1>Welcome to ShopEase</h1>
      <p>Buy quality products at the best price</p>
      <Link to="/products">
        <button>Shop Now</button>
      </Link>
    </div>
  );
}

export default Home;