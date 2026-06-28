import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>
      <p>₹{product.price}</p>

      <Link to={`/products/${product.id}`}>
        <button>View Details</button>
      </Link>

      <button>Add to Cart</button>
      <button>Add to Wishlist</button>
    </div>
  );
}

export default ProductCard;