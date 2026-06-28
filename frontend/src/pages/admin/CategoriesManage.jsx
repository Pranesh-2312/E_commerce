import { Link, useNavigate } from "react-router-dom";

function CategoriesManage() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <>
      <style>{`
        .categories-page {
          min-height: 100vh;
          display: flex;
          background: #f4f7fb;
          font-family: Arial, sans-serif;
        }

        .categories-sidebar {
          width: 270px;
          height: 100vh;
          position: fixed;
          left: 0;
          top: 0;
          background: linear-gradient(180deg, #0f172a, #1e3a8a);
          color: white;
          padding: 30px 20px;
        }

        .categories-sidebar h2 {
          text-align: center;
          font-size: 26px;
          margin-bottom: 35px;
        }

        .categories-sidebar a {
          display: block;
          color: #dbeafe;
          text-decoration: none;
          padding: 14px 18px;
          margin-bottom: 12px;
          border-radius: 12px;
          transition: 0.3s;
        }

        .categories-sidebar a:hover,
        .categories-sidebar .active-link {
          background: rgba(255,255,255,0.18);
          color: white;
          transform: translateX(6px);
        }

        .logout-btn {
          width: 100%;
          padding: 14px;
          background: #ef4444;
          color: white;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          font-weight: bold;
          margin-top: 25px;
        }

        .categories-content {
          margin-left: 270px;
          width: calc(100% - 270px);
          padding: 35px;
        }

        .categories-header {
          background: white;
          padding: 28px;
          border-radius: 20px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          margin-bottom: 28px;
        }

        .categories-header h1 {
          font-size: 34px;
          color: #0f172a;
          margin-bottom: 8px;
        }

        .categories-header p {
          color: #64748b;
        }

        .categories-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
          margin-bottom: 28px;
        }

        .category-card {
          padding: 25px;
          border-radius: 18px;
          color: white;
          box-shadow: 0 10px 25px rgba(0,0,0,0.12);
        }

        .category-card h3 {
          font-size: 16px;
          margin-bottom: 10px;
        }

        .category-card p {
          font-size: 30px;
          font-weight: bold;
        }

        .category-card:nth-child(1) {
          background: linear-gradient(135deg, #2563eb, #1e40af);
        }

        .category-card:nth-child(2) {
          background: linear-gradient(135deg, #16a34a, #15803d);
        }

        .category-card:nth-child(3) {
          background: linear-gradient(135deg, #9333ea, #6b21a8);
        }

        .category-form-box {
          background: white;
          padding: 25px;
          border-radius: 20px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          margin-bottom: 28px;
        }

        .category-form-box h2 {
          color: #0f172a;
          margin-bottom: 18px;
        }

        .category-form {
          display: grid;
          grid-template-columns: 1fr 180px;
          gap: 15px;
        }

        .category-form input {
          padding: 14px 16px;
          border: 1px solid #cbd5e1;
          border-radius: 10px;
          font-size: 15px;
        }

        .category-form input:focus {
          outline: none;
          border-color: #2563eb;
          box-shadow: 0 0 0 3px rgba(37,99,235,0.15);
        }

        .category-form button {
          background: #2563eb;
          color: white;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          font-weight: bold;
        }

        .category-form button:hover {
          background: #1d4ed8;
        }

        .category-table-box {
          background: white;
          padding: 25px;
          border-radius: 20px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          overflow-x: auto;
        }

        .category-table-box h2 {
          color: #0f172a;
          margin-bottom: 18px;
        }

        .category-table {
          width: 100%;
          border-collapse: collapse;
        }

        .category-table th {
          background: #0f172a;
          color: white;
          padding: 16px;
          text-align: left;
        }

        .category-table td {
          padding: 16px;
          border-bottom: 1px solid #e5e7eb;
          color: #334155;
        }

        .category-table tr:hover {
          background: #f8fafc;
        }

        .category-name {
          font-weight: bold;
          color: #0f172a;
        }

        .category-badge {
          background: #dcfce7;
          color: #166534;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: bold;
        }

        .edit-btn {
          background: #2563eb;
          color: white;
          border: none;
          padding: 10px 14px;
          border-radius: 8px;
          margin-right: 8px;
          cursor: pointer;
          font-weight: bold;
        }

        .delete-btn {
          background: #ef4444;
          color: white;
          border: none;
          padding: 10px 14px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: bold;
        }

        @media (max-width: 768px) {
          .categories-page {
            flex-direction: column;
          }

          .categories-sidebar {
            position: relative;
            width: 100%;
            height: auto;
          }

          .categories-content {
            margin-left: 0;
            width: 100%;
            padding: 20px;
          }

          .category-form {
            grid-template-columns: 1fr;
          }

          .category-form button {
            padding: 14px;
          }
        }
      `}</style>

      <div className="categories-page">
        <aside className="categories-sidebar">
          <h2>ShopEase Admin</h2>

          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/users">User Management</Link>
          <Link to="/admin/products">Product Management</Link>
          <Link to="/admin/inventory">Inventory Management</Link>
          <Link to="/admin/orders">Orders Management</Link>
          <Link to="/admin/categories" className="active-link">
            Categories Management
          </Link>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </aside>

        <main className="categories-content">
          <div className="categories-header">
            <h1>Categories Management</h1>
            <p>Add, update, and manage ecommerce product categories.</p>
          </div>

          <div className="categories-stats">
            <div className="category-card">
              <h3>Total Categories</h3>
              <p>12</p>
            </div>

            <div className="category-card">
              <h3>Active Categories</h3>
              <p>10</p>
            </div>

            <div className="category-card">
              <h3>Total Products</h3>
              <p>58</p>
            </div>
          </div>

          <div className="category-form-box">
            <h2>Add New Category</h2>

            <form className="category-form">
              <input type="text" placeholder="Enter Category Name" required />
              <button type="submit">Add Category</button>
            </form>
          </div>

          <div className="category-table-box">
            <h2>Category List</h2>

            <table className="category-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Category Name</th>
                  <th>Status</th>
                  <th>Total Products</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>1</td>
                  <td className="category-name">Electronics</td>
                  <td>
                    <span className="category-badge">Active</span>
                  </td>
                  <td>24</td>
                  <td>
                    <button className="edit-btn">Edit</button>
                    <button className="delete-btn">Delete</button>
                  </td>
                </tr>

                <tr>
                  <td>2</td>
                  <td className="category-name">Fashion</td>
                  <td>
                    <span className="category-badge">Active</span>
                  </td>
                  <td>18</td>
                  <td>
                    <button className="edit-btn">Edit</button>
                    <button className="delete-btn">Delete</button>
                  </td>
                </tr>

                <tr>
                  <td>3</td>
                  <td className="category-name">Accessories</td>
                  <td>
                    <span className="category-badge">Active</span>
                  </td>
                  <td>16</td>
                  <td>
                    <button className="edit-btn">Edit</button>
                    <button className="delete-btn">Delete</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </>
  );
}

export default CategoriesManage;