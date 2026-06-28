import { Link, useNavigate, useParams } from "react-router-dom";
import productData from "../../data/ProductData";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = productData.find((item) => item.id === Number(id));

  const handleAddToCart = (item) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingProduct = cart.find((cartItem) => cartItem.id === item.id);

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      cart.push({
        ...item,
        quantity: 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    navigate("/cart");
  };

  if (!product) {
    return <h1>Product not found</h1>;
  }

  return (
    <>
      <style>{`
        .details-page {
          min-height: 100vh;
          background: #f4f7fb;
          padding: 40px;
        }

        .back-btn {
          text-decoration: none;
          background: #0f172a;
          color: white;
          padding: 10px 20px;
          border-radius: 8px;
          display: inline-block;
          margin-bottom: 30px;
        }

        .details-title {
          font-size: 42px;
          color: #0f172a;
          margin-bottom: 30px;
        }

        .related-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 35px;
        }

        .related-card {
          background: white;
          padding: 20px;
          border-radius: 16px;
          text-align: center;
          box-shadow: 0 8px 25px rgba(0,0,0,0.08);
        }

        .related-card img {
          width: 100%;
          height: 250px;
          object-fit: cover;
          border-radius: 12px;
        }

        .related-card h2 {
          font-size: 24px;
          margin: 18px 0 8px;
          color: #0f172a;
        }

        .related-card p {
          font-size: 20px;
          font-weight: bold;
          color: #2563eb;
        }

        .related-card button {
          background: #2563eb;
          color: white;
          border: none;
          padding: 12px 30px;
          border-radius: 8px;
          font-weight: bold;
          cursor: pointer;
        }

        .related-card button:hover {
          background: #1d4ed8;
        }

        @media (max-width: 992px) {
          .related-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 576px) {
          .related-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="details-page">
        <Link to="/products" className="back-btn">
          Back
        </Link>

        <h1 className="details-title">{product.name}</h1>

        <div className="related-grid">
          {product.related.map((item) => (
            <div className="related-card" key={item.id}>
              <img src={item.image} alt={item.name} />

              <h2>{item.name}</h2>

              <p>{item.price}</p>

              <button onClick={() => handleAddToCart(item)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default ProductDetails;