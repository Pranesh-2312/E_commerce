import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      <style>{`
        .admin-dashboard-page {
          min-height: 100vh;
          display: flex;
          background: #f4f7fb;
          font-family: Arial, sans-serif;
        }

        .admin-dashboard-sidebar {
          width: 270px;
          background: linear-gradient(180deg, #0f172a, #1e3a8a);
          color: white;
          padding: 30px 20px;
          position: fixed;
          top: 0;
          left: 0;
          height: 100vh;
        }

        .admin-dashboard-sidebar h2 {
          font-size: 26px;
          margin-bottom: 35px;
          text-align: center;
        }

        .admin-dashboard-sidebar a {
          display: block;
          color: #dbeafe;
          text-decoration: none;
          padding: 14px 18px;
          margin-bottom: 12px;
          border-radius: 12px;
          font-size: 15px;
          transition: 0.3s;
        }

        .admin-dashboard-sidebar a:hover {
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
          font-size: 15px;
          font-weight: bold;
          margin-top: 25px;
        }

        .logout-btn:hover {
          background: #dc2626;
        }

        .admin-dashboard-content {
          margin-left: 270px;
          padding: 35px;
          width: calc(100% - 270px);
        }

        .dashboard-header {
          background: white;
          padding: 28px;
          border-radius: 20px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          margin-bottom: 30px;
        }

        .dashboard-header h1 {
          font-size: 34px;
          color: #0f172a;
          margin-bottom: 8px;
        }

        .dashboard-header p {
          color: #64748b;
          font-size: 16px;
        }

        .dashboard-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
          gap: 24px;
        }

        .dashboard-card {
          padding: 28px;
          border-radius: 20px;
          color: white;
          box-shadow: 0 12px 28px rgba(0,0,0,0.15);
          transition: 0.3s;
        }

        .dashboard-card:hover {
          transform: translateY(-6px);
        }

        .dashboard-card h3 {
          color: white;
          font-size: 16px;
          margin-bottom: 14px;
        }

        .dashboard-card p {
          font-size: 34px;
          font-weight: bold;
          color: white;
        }

        .dashboard-card:nth-child(1) {
          background: linear-gradient(135deg, #2563eb, #1e40af);
        }

        .dashboard-card:nth-child(2) {
          background: linear-gradient(135deg, #16a34a, #15803d);
        }

        .dashboard-card:nth-child(3) {
          background: linear-gradient(135deg, #f97316, #c2410c);
        }

        .dashboard-card:nth-child(4) {
          background: linear-gradient(135deg, #9333ea, #6b21a8);
        }

        .dashboard-section {
          margin-top: 35px;
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 25px;
        }

        .recent-box {
          background: white;
          padding: 25px;
          border-radius: 20px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
        }

        .recent-box h2 {
          margin-bottom: 18px;
          color: #0f172a;
        }

        .recent-box table {
          width: 100%;
          border-collapse: collapse;
        }

        .recent-box th {
          background: #0f172a;
          color: white;
          padding: 14px;
          text-align: left;
        }

        .recent-box td {
          padding: 14px;
          border-bottom: 1px solid #e5e7eb;
        }

        .status {
          background: #dcfce7;
          color: #166534;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: bold;
        }

        .quick-actions button {
          width: 100%;
          padding: 14px;
          margin-bottom: 14px;
          background: #2563eb;
          color: white;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          font-weight: bold;
        }

        .quick-actions button:hover {
          background: #1d4ed8;
        }

        @media (max-width: 768px) {
          .admin-dashboard-page {
            flex-direction: column;
          }

          .admin-dashboard-sidebar {
            position: relative;
            width: 100%;
            height: auto;
          }

          .admin-dashboard-content {
            margin-left: 0;
            width: 100%;
            padding: 20px;
          }

          .dashboard-section {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="admin-dashboard-page">
        <aside className="admin-dashboard-sidebar">
          <h2>ShopEase Admin</h2>

          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/users">User Management</Link>
          <Link to="/admin/products">Product Management</Link>
          <Link to="/admin/inventory">Inventory Management</Link>
          <Link to="/admin/orders">Orders Management</Link>
          <Link to="/admin/categories">Categories Management</Link>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </aside>

        <main className="admin-dashboard-content">
          <div className="dashboard-header">
            <h1>Sales Dashboard</h1>
            <p>Welcome back, Admin. Manage your ecommerce store easily.</p>
          </div>

          <div className="dashboard-grid">
            <div className="dashboard-card">
              <h3>Total Sales</h3>
              <p>₹75,000</p>
            </div>

            <div className="dashboard-card">
              <h3>Total Orders</h3>
              <p>145</p>
            </div>

            <div className="dashboard-card">
              <h3>Total Users</h3>
              <p>320</p>
            </div>

            <div className="dashboard-card">
              <h3>Total Products</h3>
              <p>58</p>
            </div>
          </div>

          <div className="dashboard-section">
            <div className="recent-box">
              <h2>Recent Orders</h2>

              <table>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>#1001</td>
                    <td>Adharsh</td>
                    <td>₹1,999</td>
                    <td>
                      <span className="status">Delivered</span>
                    </td>
                  </tr>

                  <tr>
                    <td>#1002</td>
                    <td>Rahul</td>
                    <td>₹999</td>
                    <td>
                      <span className="status">Shipped</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="recent-box quick-actions">
              <h2>Quick Actions</h2>

              <Link to="/admin/products">
                <button>Add Product</button>
              </Link>

              <Link to="/admin/orders">
                <button>View Orders</button>
              </Link>

              <Link to="/admin/users">
                <button>Manage Users</button>
              </Link>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}

export default Dashboard;