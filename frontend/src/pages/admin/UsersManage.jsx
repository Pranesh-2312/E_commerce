import { Link } from "react-router-dom";

function UsersManage() {
  return (
    <>
      <style>{`
        .users-admin-page {
          min-height: 100vh;
          display: flex;
          background: #f4f7fb;
          font-family: Arial, sans-serif;
        }

        .users-sidebar {
          width: 270px;
          height: 100vh;
          position: fixed;
          left: 0;
          top: 0;
          background: linear-gradient(180deg, #0f172a, #1e3a8a);
          padding: 30px 20px;
          color: white;
        }

        .users-sidebar h2 {
          text-align: center;
          font-size: 25px;
          margin-bottom: 35px;
        }

        .users-sidebar a {
          display: block;
          color: #dbeafe;
          text-decoration: none;
          padding: 14px 18px;
          margin-bottom: 12px;
          border-radius: 12px;
          transition: 0.3s;
        }

        .users-sidebar a:hover {
          background: rgba(255,255,255,0.18);
          color: white;
          transform: translateX(6px);
        }

        .users-sidebar .active-link {
          background: #2563eb;
          color: white;
        }

        .logout-link {
          background: #ef4444 !important;
          color: white !important;
          text-align: center;
          margin-top: 25px;
        }

        .users-content {
          margin-left: 270px;
          width: calc(100% - 270px);
          padding: 35px;
        }

        .users-header {
          background: white;
          padding: 28px;
          border-radius: 20px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          margin-bottom: 28px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .users-header h1 {
          font-size: 34px;
          color: #0f172a;
          margin-bottom: 8px;
        }

        .users-header p {
          color: #64748b;
        }

        .add-user-btn {
          background: linear-gradient(135deg, #2563eb, #1d4ed8);
          color: white;
          border: none;
          padding: 13px 18px;
          border-radius: 12px;
          cursor: pointer;
          font-weight: bold;
        }

        .user-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
          margin-bottom: 28px;
        }

        .user-card {
          background: white;
          padding: 25px;
          border-radius: 18px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          border-left: 6px solid #2563eb;
        }

        .user-card h3 {
          color: #64748b;
          margin-bottom: 10px;
          font-size: 16px;
        }

        .user-card p {
          font-size: 28px;
          font-weight: bold;
          color: #0f172a;
        }

        .table-wrapper {
          background: white;
          padding: 25px;
          border-radius: 20px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          overflow-x: auto;
        }

        .table-title {
          font-size: 22px;
          margin-bottom: 18px;
          color: #0f172a;
        }

        .users-table {
          width: 100%;
          border-collapse: collapse;
        }

        .users-table th {
          background: #0f172a;
          color: white;
          padding: 16px;
          text-align: left;
        }

        .users-table td {
          padding: 16px;
          border-bottom: 1px solid #e5e7eb;
          color: #334155;
        }

        .users-table tr:hover {
          background: #f8fafc;
        }

        .user-name-box {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .user-avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: #2563eb;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
        }

        .status-active {
          background: #dcfce7;
          color: #166534;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: bold;
        }

        .view-btn {
          background: #2563eb;
          color: white;
          border: none;
          padding: 9px 13px;
          border-radius: 8px;
          margin-right: 8px;
          cursor: pointer;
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
          .users-admin-page {
            flex-direction: column;
          }

          .users-sidebar {
            position: relative;
            width: 100%;
            height: auto;
          }

          .users-content {
            margin-left: 0;
            width: 100%;
            padding: 20px;
          }

          .users-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 15px;
          }
        }
      `}</style>

      <div className="users-admin-page">
        <aside className="users-sidebar">
          <h2>ShopEase Admin</h2>

          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/users" className="active-link">User Management</Link>
          <Link to="/admin/products">Product Management</Link>
          <Link to="/admin/inventory">Inventory Management</Link>
          <Link to="/admin/orders">Orders Management</Link>
          <Link to="/admin/categories">Categories Management</Link>
          <Link to="/admin/login" className="logout-link">Logout</Link>
        </aside>

        <main className="users-content">
          <div className="users-header">
            <div>
              <h1>User Management</h1>
              <p>Manage registered customers and user account details.</p>
            </div>

            <button className="add-user-btn">+ Add User</button>
          </div>

          <div className="user-stats">
            <div className="user-card">
              <h3>Total Users</h3>
              <p>320</p>
            </div>

            <div className="user-card">
              <h3>Active Users</h3>
              <p>285</p>
            </div>

            <div className="user-card">
              <h3>New Users</h3>
              <p>24</p>
            </div>
          </div>

          <div className="table-wrapper">
            <h2 className="table-title">Registered Users</h2>

            <table className="users-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>User</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>1</td>
                  <td>
                    <div className="user-name-box">
                      <div className="user-avatar">A</div>
                      <span>Adharsh</span>
                    </div>
                  </td>
                  <td>adharsh@gmail.com</td>
                  <td>9876543210</td>
                  <td><span className="status-active">Active</span></td>
                  <td>
                    <button className="view-btn">View</button>
                    <button className="delete-btn">Delete</button>
                  </td>
                </tr>

                <tr>
                  <td>2</td>
                  <td>
                    <div className="user-name-box">
                      <div className="user-avatar">R</div>
                      <span>Rahul</span>
                    </div>
                  </td>
                  <td>rahul@gmail.com</td>
                  <td>9876500000</td>
                  <td><span className="status-active">Active</span></td>
                  <td>
                    <button className="view-btn">View</button>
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

export default UsersManage;