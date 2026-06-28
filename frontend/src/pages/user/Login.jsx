import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const username = e.target.email.value;
    const password = e.target.password.value;

    if (username === "admin" && password === "admin123") {
      alert("Admin Login Successful!");
      navigate("/admin/dashboard");
    } else {
      alert("User Login Successful!");
      navigate("/products");
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();

    alert("Registration Successful! Please login now.");
    setIsLogin(true);
  };

  return (
    <>
      <style>{`
        .auth-page {
          min-height: calc(100vh - 80px);
          background: #eef3ff;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 40px 20px;
        }

        .auth-box {
          width: 950px;
          height: 560px;
          background: white;
          border-radius: 24px;
          overflow: hidden;
          position: relative;
          box-shadow: 0 25px 60px rgba(15, 23, 42, 0.2);
        }

        .auth-left {
          position: absolute;
          top: 0;
          width: 50%;
          height: 100%;
          background: linear-gradient(135deg, #111827, #2563eb);
          color: white;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 60px;
          transition: all 0.6s ease;
          z-index: 2;
        }

        .auth-left.login {
          left: 0;
        }

        .auth-left.register {
          left: 50%;
        }

        .auth-left h1 {
          font-size: 48px;
          margin-bottom: 15px;
        }

        .auth-left p {
          font-size: 22px;
          color: #dbeafe;
        }

        .auth-form {
          position: absolute;
          top: 0;
          width: 50%;
          height: 100%;
          padding: 55px 48px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          transition: all 0.6s ease;
        }

        .auth-form.login {
          left: 50%;
        }

        .auth-form.register {
          left: 0;
        }

        .auth-form h2 {
          font-size: 34px;
          margin-bottom: 8px;
          color: #111827;
        }

        .auth-subtitle {
          color: #64748b;
          margin-bottom: 25px;
        }

        .auth-form form {
          display: flex;
          flex-direction: column;
        }

        .auth-form input {
          padding: 15px 18px;
          margin-bottom: 16px;
          border: 1px solid #cbd5e1;
          border-radius: 10px;
          font-size: 15px;
        }

        .auth-form input:focus {
          outline: none;
          border-color: #2563eb;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
        }

        .submit-btn {
          padding: 15px;
          background: linear-gradient(135deg, #2563eb, #1d4ed8);
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: bold;
          cursor: pointer;
        }

        .submit-btn:hover {
          background: linear-gradient(135deg, #1d4ed8, #1e40af);
        }

        .auth-switch {
          margin-top: 22px;
          text-align: center;
          color: #475569;
        }

        .auth-switch span {
          color: #2563eb;
          font-weight: bold;
          cursor: pointer;
        }

        @media (max-width: 768px) {
          .auth-box {
            width: 100%;
            height: auto;
            display: flex;
            flex-direction: column;
          }

          .auth-left,
          .auth-form {
            position: relative;
            width: 100%;
            left: 0 !important;
            height: auto;
          }

          .auth-left {
            padding: 40px 25px;
            text-align: center;
          }

          .auth-form {
            padding: 40px 25px;
          }
        }
      `}</style>

      <div className="auth-page">
        <div className="auth-box">
          <div className={`auth-left ${isLogin ? "login" : "register"}`}>
            <h1>ShopEase</h1>
            <p>Welcome to Online Shopping</p>
          </div>

          <div className={`auth-form ${isLogin ? "login" : "register"}`}>
            <h2>{isLogin ? "Login" : "Register"}</h2>

            <p className="auth-subtitle">
              {isLogin ? "Login to continue" : "Create your account"}
            </p>

            <form onSubmit={isLogin ? handleLogin : handleRegister}>
              {!isLogin && (
                <input type="text" placeholder="Full Name" required />
              )}

              <input
                name="email"
                type="text"
                placeholder="Email Address / Username"
                required
              />

              {!isLogin && (
                <input type="tel" placeholder="Phone Number" required />
              )}

              <input
                name="password"
                type="password"
                placeholder="Password"
                required
              />

              {!isLogin && (
                <input
                  type="password"
                  placeholder="Confirm Password"
                  required
                />
              )}

              <button className="submit-btn" type="submit">
                {isLogin ? "Login" : "Register"}
              </button>
            </form>

            <p className="auth-switch">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <span onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? " Register" : " Login"}
              </span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;