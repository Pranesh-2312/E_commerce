import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function ProductsManage() {
  const [products, setProducts] = useState([]);
  const [product, setProduct] = useState({
    name: "",
    price: "",
    stock: "",
    image: "",
  });

  useEffect(() => {
    const savedProducts = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(savedProducts);
  }, []);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleAddProduct = (e) => {
    e.preventDefault();

    const newProduct = {
      id: Date.now(),
      ...product,
    };

    const updatedProducts = [...products, newProduct];

    setProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));

    alert("Product Added Successfully");

    setProduct({
      name: "",
      price: "",
      stock: "",
      image: "",
    });
  };

  const handleDelete = (id) => {
    const updatedProducts = products.filter((item) => item.id !== id);
    setProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));
  };

  return (
    <>
      <style>{`
        .products-admin-page {
          min-height: 100vh;
          display: flex;
          background: #f4f7fb;
          font-family: Arial, sans-serif;
        }

        .products-sidebar {
          width: 270px;
          height: 100vh;
          position: fixed;
          left: 0;
          top: 0;
          background: linear-gradient(180deg, #0f172a, #1e3a8a);
          padding: 30px 20px;
          color: white;
        }

        .products-sidebar h2 {
          text-align: center;
          font-size: 25px;
          margin-bottom: 35px;
        }

        .products-sidebar a {
          display: block;
          color: #dbeafe;
          text-decoration: none;
          padding: 14px 18px;
          margin-bottom: 12px;
          border-radius: 12px;
          transition: 0.3s;
        }

        .products-sidebar a:hover {
          background: rgba(255,255,255,0.18);
          color: white;
          transform: translateX(6px);
        }

        .products-sidebar .active-link {
          background: #2563eb;
          color: white;
        }

        .logout-link {
          background: #ef4444 !important;
          color: white !important;
          text-align: center;
          margin-top: 25px;
        }

        .products-content {
          margin-left: 270px;
          width: calc(100% - 270px);
          padding: 35px;
        }

        .products-header,
        .product-form-box,
        .table-wrapper {
          background: white;
          padding: 28px;
          border-radius: 20px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          margin-bottom: 28px;
        }

        .products-header h1 {
          font-size: 34px;
          color: #0f172a;
          margin-bottom: 8px;
        }

        .products-header p {
          color: #64748b;
        }

        .product-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
          margin-bottom: 28px;
        }

        .product-card {
          background: white;
          padding: 25px;
          border-radius: 18px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          border-left: 6px solid #2563eb;
        }

        .product-card h3 {
          color: #64748b;
          margin-bottom: 10px;
          font-size: 16px;
        }

        .product-card p {
          font-size: 28px;
          font-weight: bold;
          color: #0f172a;
        }

        .product-form-box h2,
        .table-wrapper h2 {
          color: #0f172a;
          margin-bottom: 20px;
        }

        .product-form {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 18px;
        }

        .product-form input {
          padding: 14px 16px;
          border: 1px solid #cbd5e1;
          border-radius: 10px;
          font-size: 15px;
        }

        .product-form input:focus {
          outline: none;
          border-color: #2563eb;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
        }

        .product-form button {
          padding: 14px;
          background: linear-gradient(135deg, #2563eb, #1d4ed8);
          color: white;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          font-weight: bold;
        }

        .table-wrapper {
          overflow-x: auto;
        }

        .products-table {
          width: 100%;
          border-collapse: collapse;
        }

        .products-table th {
          background: #0f172a;
          color: white;
          padding: 16px;
          text-align: left;
        }

        .products-table td {
          padding: 16px;
          border-bottom: 1px solid #e5e7eb;
          color: #334155;
        }

        .products-table tr:hover {
          background: #f8fafc;
        }

        .product-name-box {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .product-img {
          width: 45px;
          height: 45px;
          border-radius: 10px;
          object-fit: cover;
          background: #e2e8f0;
        }

        .stock-badge {
          background: #dcfce7;
          color: #166534;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: bold;
        }

        .low-stock {
          background: #fee2e2;
          color: #991b1b;
        }

        .delete-btn {
          background: #ef4444;
          color: white;
          border: none;
          padding: 9px 13px;
          border-radius: 8px;
          cursor: pointer;
        }

        @media (max-width: 768px) {
          .products-admin-page {
            flex-direction: column;
          }

          .products-sidebar {
            position: relative;
            width: 100%;
            height: auto;
          }

          .products-content {
            margin-left: 0;
            width: 100%;
            padding: 20px;
          }
        }
      `}</style>

      <div className="products-admin-page">
        <aside className="products-sidebar">
          <h2>ShopEase Admin</h2>

          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/users">User Management</Link>
          <Link to="/admin/products" className="active-link">
            Product Management
          </Link>
          <Link to="/admin/inventory">Inventory Management</Link>
          <Link to="/admin/orders">Orders Management</Link>
          <Link to="/admin/categories">Categories Management</Link>
          <Link to="/admin/login" className="logout-link">
            Logout
          </Link>
        </aside>

        <main className="products-content">
          <div className="products-header">
            <h1>Product Management</h1>
            <p>Add, edit, delete, and manage all ecommerce products.</p>
          </div>

          <div className="product-stats">
            <div className="product-card">
              <h3>Total Products</h3>
              <p>{products.length}</p>
            </div>

            <div className="product-card">
              <h3>In Stock</h3>
              <p>{products.filter((item) => Number(item.stock) > 10).length}</p>
            </div>

            <div className="product-card">
              <h3>Low Stock</h3>
              <p>{products.filter((item) => Number(item.stock) <= 10).length}</p>
            </div>
          </div>

          <div className="product-form-box">
            <h2>Add New Product</h2>

            <form className="product-form" onSubmit={handleAddProduct}>
              <input
                type="text"
                name="name"
                placeholder="Product Name"
                value={product.name}
                onChange={handleChange}
                required
              />

              <input
                type="number"
                name="price"
                placeholder="Price"
                value={product.price}
                onChange={handleChange}
                required
              />

              <input
                type="number"
                name="stock"
                placeholder="Stock"
                value={product.stock}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="image"
                placeholder="Image URL"
                value={product.image}
                onChange={handleChange}
                required
              />

              <button type="submit">Add Product</button>
            </form>
          </div>

          <div className="table-wrapper">
            <h2>Product List</h2>

            <table className="products-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {products.length === 0 ? (
                  <tr>
                    <td colSpan="5">No products added yet</td>
                  </tr>
                ) : (
                  products.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="product-name-box">
                          <img
                            className="product-img"
                            src={item.image}
                            alt={item.name}
                          />
                          <span>{item.name}</span>
                        </div>
                      </td>

                      <td>₹{item.price}</td>
                      <td>{item.stock}</td>

                      <td>
                        <span
                          className={
                            Number(item.stock) <= 10
                              ? "stock-badge low-stock"
                              : "stock-badge"
                          }
                        >
                          {Number(item.stock) <= 10
                            ? "Low Stock"
                            : "Available"}
                        </span>
                      </td>

                      <td>
                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(item.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </>
  );
}

export default ProductsManage;