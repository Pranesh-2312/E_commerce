import { Link } from "react-router-dom";
import productData from "../../data/ProductData";

function Products() {
  return (
    <>
      <style>{`
        .products-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #eef2ff, #f8fafc);
          padding: 50px 60px;
        }

        .products-header {
          text-align: center;
          margin-bottom: 45px;
        }

        .products-header h1 {
          font-size: 46px;
          color: #0f172a;
          margin-bottom: 12px;
        }

        .products-header p {
          color: #64748b;
          font-size: 18px;
        }

        .search-box {
          width: 420px;
          max-width: 100%;
          padding: 15px 18px;
          border: 1px solid #cbd5e1;
          border-radius: 30px;
          outline: none;
          margin-top: 25px;
          font-size: 16px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.06);
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 35px;
          max-width: 1500px;
          margin: 0 auto;
        }

        .product-card {
          background: #ffffff;
          border-radius: 22px;
          padding: 18px;
          text-align: center;
          box-shadow: 0 12px 30px rgba(15, 23, 42, 0.10);
          transition: 0.3s ease;
        }

        .product-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 18px 40px rgba(15, 23, 42, 0.18);
        }

        .product-card img {
          width: 100%;
          height: 230px;
          object-fit: cover;
          border-radius: 18px;
        }

        .product-card h2 {
          margin: 22px 0 18px;
          color: #0f172a;
          font-size: 24px;
        }

        .view-btn {
          display: inline-block;
          background: linear-gradient(135deg, #2563eb, #1d4ed8);
          color: white;
          text-decoration: none;
          padding: 12px 42px;
          border-radius: 30px;
          font-weight: bold;
          transition: 0.3s ease;
        }

        .view-btn:hover {
          background: linear-gradient(135deg, #1d4ed8, #1e40af);
          transform: scale(1.05);
        }

        @media (max-width: 1200px) {
          .products-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 900px) {
          .products-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .products-page {
            padding: 40px 30px;
          }
        }

        @media (max-width: 576px) {
          .products-grid {
            grid-template-columns: 1fr;
          }

          .products-header h1 {
            font-size: 34px;
          }

          .product-card img {
            height: 250px;
          }
        }
      `}</style>

      <div className="products-page">
        <div className="products-header">
          <h1>Men's Accessories</h1>
          <p>Choose premium accessories for your daily style</p>

          <input
            className="search-box"
            type="text"
            placeholder="Search accessories..."
          />
        </div>

        <div className="products-grid">
          {productData.map((item) => (
            <div className="product-card" key={item.id}>
              <img src={item.image} alt={item.name} />

              <h2>{item.name}</h2>

              <Link to={`/products/${item.id}`} className="view-btn">
                View
              </Link>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Products;