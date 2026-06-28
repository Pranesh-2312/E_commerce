import { Link, useNavigate } from "react-router-dom";

function InventoryManage() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <>
      <style>{`
        .inventory-page {
          min-height: 100vh;
          display: flex;
          background: #f4f7fb;
          font-family: Arial, sans-serif;
        }

        .inventory-sidebar {
          width: 270px;
          height: 100vh;
          position: fixed;
          left: 0;
          top: 0;
          background: linear-gradient(180deg, #0f172a, #1e3a8a);
          color: white;
          padding: 30px 20px;
        }

        .inventory-sidebar h2 {
          text-align: center;
          font-size: 26px;
          margin-bottom: 35px;
        }

        .inventory-sidebar a {
          display: block;
          color: #dbeafe;
          text-decoration: none;
          padding: 14px 18px;
          margin-bottom: 12px;
          border-radius: 12px;
          transition: 0.3s;
        }

        .inventory-sidebar a:hover,
        .inventory-sidebar .active-link {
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

        .inventory-content {
          margin-left: 270px;
          width: calc(100% - 270px);
          padding: 35px;
        }

        .inventory-header {
          background: white;
          padding: 28px;
          border-radius: 20px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          margin-bottom: 28px;
        }

        .inventory-header h1 {
          font-size: 34px;
          color: #0f172a;
          margin-bottom: 8px;
        }

        .inventory-header p {
          color: #64748b;
        }

        .inventory-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
          margin-bottom: 28px;
        }

        .inventory-card {
          padding: 25px;
          border-radius: 18px;
          color: white;
          box-shadow: 0 10px 25px rgba(0,0,0,0.12);
        }

        .inventory-card h3 {
          font-size: 16px;
          margin-bottom: 10px;
        }

        .inventory-card p {
          font-size: 30px;
          font-weight: bold;
        }

        .inventory-card:nth-child(1) {
          background: linear-gradient(135deg, #2563eb, #1e40af);
        }

        .inventory-card:nth-child(2) {
          background: linear-gradient(135deg, #16a34a, #15803d);
        }

        .inventory-card:nth-child(3) {
          background: linear-gradient(135deg, #f97316, #c2410c);
        }

        .inventory-table-box {
          background: white;
          padding: 25px;
          border-radius: 20px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          overflow-x: auto;
        }

        .inventory-table-box h2 {
          color: #0f172a;
          margin-bottom: 18px;
        }

        .inventory-table {
          width: 100%;
          border-collapse: collapse;
        }

        .inventory-table th {
          background: #0f172a;
          color: white;
          padding: 16px;
          text-align: left;
        }

        .inventory-table td {
          padding: 16px;
          border-bottom: 1px solid #e5e7eb;
          color: #334155;
        }

        .inventory-table tr:hover {
          background: #f8fafc;
        }

        .product-name {
          font-weight: bold;
          color: #0f172a;
        }

        .stock-badge {
          background: #dcfce7;
          color: #166534;
          padding: 6px 12px;
          border-radius: 20px;
          font-weight: bold;
          font-size: 13px;
        }

        .low-stock {
          background: #fee2e2;
          color: #991b1b;
        }

        .inventory-table input {
          padding: 11px;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          width: 140px;
        }

        .update-btn {
          background: #2563eb;
          color: white;
          border: none;
          padding: 10px 16px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: bold;
        }

        .update-btn:hover {
          background: #1d4ed8;
        }

        @media (max-width: 768px) {
          .inventory-page {
            flex-direction: column;
          }

          .inventory-sidebar {
            position: relative;
            width: 100%;
            height: auto;
          }

          .inventory-content {
            margin-left: 0;
            width: 100%;
            padding: 20px;
          }
        }
      `}</style>

      <div className="inventory-page">
        <aside className="inventory-sidebar">
          <h2>ShopEase Admin</h2>

          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/users">User Management</Link>
          <Link to="/admin/products">Product Management</Link>
          <Link to="/admin/inventory" className="active-link">
            Inventory Management
          </Link>
          <Link to="/admin/orders">Orders Management</Link>
          <Link to="/admin/categories">Categories Management</Link>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </aside>

        <main className="inventory-content">
          <div className="inventory-header">
            <h1>Inventory Management</h1>
            <p>Track product stock levels and update inventory easily.</p>
          </div>

          <div className="inventory-stats">
            <div className="inventory-card">
              <h3>Total Stock</h3>
              <p>320</p>
            </div>

            <div className="inventory-card">
              <h3>Available Products</h3>
              <p>58</p>
            </div>

            <div className="inventory-card">
              <h3>Low Stock Items</h3>
              <p>8</p>
            </div>
          </div>

          <div className="inventory-table-box">
            <h2>Stock Details</h2>

            <table className="inventory-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Current Stock</th>
                  <th>Status</th>
                  <th>Update Stock</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td className="product-name">Smart Watch</td>
                  <td>25</td>
                  <td>
                    <span className="stock-badge">In Stock</span>
                  </td>
                  <td>
                    <input type="number" placeholder="New Stock" />
                  </td>
                  <td>
                    <button className="update-btn">Update</button>
                  </td>
                </tr>

                <tr>
                  <td className="product-name">Headphones</td>
                  <td>5</td>
                  <td>
                    <span className="stock-badge low-stock">Low Stock</span>
                  </td>
                  <td>
                    <input type="number" placeholder="New Stock" />
                  </td>
                  <td>
                    <button className="update-btn">Update</button>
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

export default InventoryManage;