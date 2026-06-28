import { Link, useNavigate } from "react-router-dom";

function OrdersManage() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <>
      <style>{`
        .orders-page {
          min-height: 100vh;
          display: flex;
          background: #f4f7fb;
          font-family: Arial, sans-serif;
        }

        .orders-sidebar {
          width: 270px;
          height: 100vh;
          position: fixed;
          left: 0;
          top: 0;
          background: linear-gradient(180deg, #0f172a, #1e3a8a);
          color: white;
          padding: 30px 20px;
        }

        .orders-sidebar h2 {
          text-align: center;
          font-size: 26px;
          margin-bottom: 35px;
        }

        .orders-sidebar a {
          display: block;
          color: #dbeafe;
          text-decoration: none;
          padding: 14px 18px;
          margin-bottom: 12px;
          border-radius: 12px;
          transition: 0.3s;
        }

        .orders-sidebar a:hover,
        .orders-sidebar .active-link {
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

        .orders-content {
          margin-left: 270px;
          width: calc(100% - 270px);
          padding: 35px;
        }

        .orders-header {
          background: white;
          padding: 28px;
          border-radius: 20px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          margin-bottom: 28px;
        }

        .orders-header h1 {
          font-size: 34px;
          color: #0f172a;
          margin-bottom: 8px;
        }

        .orders-header p {
          color: #64748b;
        }

        .orders-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
          margin-bottom: 28px;
        }

        .orders-card {
          padding: 25px;
          border-radius: 18px;
          color: white;
          box-shadow: 0 10px 25px rgba(0,0,0,0.12);
        }

        .orders-card h3 {
          font-size: 16px;
          margin-bottom: 10px;
        }

        .orders-card p {
          font-size: 30px;
          font-weight: bold;
        }

        .orders-card:nth-child(1) {
          background: linear-gradient(135deg, #2563eb, #1e40af);
        }

        .orders-card:nth-child(2) {
          background: linear-gradient(135deg, #16a34a, #15803d);
        }

        .orders-card:nth-child(3) {
          background: linear-gradient(135deg, #f97316, #c2410c);
        }

        .orders-card:nth-child(4) {
          background: linear-gradient(135deg, #9333ea, #6b21a8);
        }

        .orders-table-box {
          background: white;
          padding: 25px;
          border-radius: 20px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          overflow-x: auto;
        }

        .orders-table-box h2 {
          color: #0f172a;
          margin-bottom: 18px;
        }

        .orders-table {
          width: 100%;
          border-collapse: collapse;
        }

        .orders-table th {
          background: #0f172a;
          color: white;
          padding: 16px;
          text-align: left;
        }

        .orders-table td {
          padding: 16px;
          border-bottom: 1px solid #e5e7eb;
          color: #334155;
        }

        .orders-table tr:hover {
          background: #f8fafc;
        }

        .order-id {
          font-weight: bold;
          color: #2563eb;
        }

        .status-badge {
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: bold;
        }

        .pending {
          background: #fef3c7;
          color: #92400e;
        }

        .shipped {
          background: #dbeafe;
          color: #1e40af;
        }

        .delivered {
          background: #dcfce7;
          color: #166534;
        }

        .cancelled {
          background: #fee2e2;
          color: #991b1b;
        }

        .orders-table select {
          padding: 10px;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          background: white;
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
          .orders-page {
            flex-direction: column;
          }

          .orders-sidebar {
            position: relative;
            width: 100%;
            height: auto;
          }

          .orders-content {
            margin-left: 0;
            width: 100%;
            padding: 20px;
          }
        }
      `}</style>

      <div className="orders-page">
        <aside className="orders-sidebar">
          <h2>ShopEase Admin</h2>

          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/users">User Management</Link>
          <Link to="/admin/products">Product Management</Link>
          <Link to="/admin/inventory">Inventory Management</Link>
          <Link to="/admin/orders" className="active-link">
            Orders Management
          </Link>
          <Link to="/admin/categories">Categories Management</Link>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </aside>

        <main className="orders-content">
          <div className="orders-header">
            <h1>Orders Management</h1>
            <p>View customer orders and update delivery status.</p>
          </div>

          <div className="orders-stats">
            <div className="orders-card">
              <h3>Total Orders</h3>
              <p>145</p>
            </div>

            <div className="orders-card">
              <h3>Delivered</h3>
              <p>98</p>
            </div>

            <div className="orders-card">
              <h3>Pending</h3>
              <p>32</p>
            </div>

            <div className="orders-card">
              <h3>Cancelled</h3>
              <p>15</p>
            </div>
          </div>

          <div className="orders-table-box">
            <h2>Recent Orders</h2>

            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>User</th>
                  <th>Amount</th>
                  <th>Current Status</th>
                  <th>Update Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td className="order-id">#1001</td>
                  <td>Adharsh</td>
                  <td>₹1999</td>
                  <td>
                    <span className="status-badge pending">Pending</span>
                  </td>
                  <td>
                    <select>
                      <option>Pending</option>
                      <option>Shipped</option>
                      <option>Delivered</option>
                      <option>Cancelled</option>
                    </select>
                  </td>
                  <td>
                    <button className="update-btn">Update</button>
                  </td>
                </tr>

                <tr>
                  <td className="order-id">#1002</td>
                  <td>Rahul</td>
                  <td>₹999</td>
                  <td>
                    <span className="status-badge shipped">Shipped</span>
                  </td>
                  <td>
                    <select>
                      <option>Shipped</option>
                      <option>Pending</option>
                      <option>Delivered</option>
                      <option>Cancelled</option>
                    </select>
                  </td>
                  <td>
                    <button className="update-btn">Update</button>
                  </td>
                </tr>

                <tr>
                  <td className="order-id">#1003</td>
                  <td>Kavin</td>
                  <td>₹2499</td>
                  <td>
                    <span className="status-badge delivered">Delivered</span>
                  </td>
                  <td>
                    <select>
                      <option>Delivered</option>
                      <option>Pending</option>
                      <option>Shipped</option>
                      <option>Cancelled</option>
                    </select>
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

export default OrdersManage;