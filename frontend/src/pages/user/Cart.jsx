import { useEffect, useState } from "react";

function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(items);
  }, []);

  const saveCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const removeItem = (id) => {
    const updated = cart.filter((item) => item.id !== id);
    saveCart(updated);
  };

  const increaseQty = (id) => {
    const updated = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    saveCart(updated);
  };

  const decreaseQty = (id) => {
    const updated = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 }
        : item
    );

    saveCart(updated);
  };

  const getPrice = (price) => {
    return Number(String(price).replace("₹", ""));
  };

  const grandTotal = cart.reduce((sum, item) => {
    const price = getPrice(item.price);
    return sum + price * item.quantity;
  }, 0);

  return (
    <>
      <style>{`
        .cart-page {
          min-height: 100vh;
          background: #f4f7fb;
          padding: 40px;
        }

        .cart-title {
          font-size: 40px;
          color: #0f172a;
          margin-bottom: 35px;
        }

        .cart-card {
          display: flex;
          align-items: center;
          gap: 30px;
          background: #fff;
          padding: 20px;
          border-radius: 15px;
          box-shadow: 0 8px 20px rgba(0,0,0,.08);
          margin-bottom: 25px;
        }

        .cart-card img {
          width: 160px;
          height: 160px;
          object-fit: cover;
          border-radius: 12px;
        }

        .details {
          flex: 1;
        }

        .details h2 {
          margin-bottom: 15px;
          color: #0f172a;
        }

        .details p {
          font-size: 18px;
          margin: 8px 0;
          color: #475569;
        }

        .details h3 {
          color: #2563eb;
          margin-top: 15px;
        }

        .quantity-box {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 12px 0;
        }

        .qty-btn {
          width: 36px;
          height: 36px;
          border: none;
          border-radius: 8px;
          background: #2563eb;
          color: white;
          font-size: 22px;
          font-weight: bold;
          cursor: pointer;
        }

        .qty-btn:hover {
          background: #1d4ed8;
        }

        .qty-number {
          font-size: 22px;
          font-weight: bold;
          min-width: 30px;
          text-align: center;
        }

        .remove-btn {
          background: #ef4444;
          color: #fff;
          border: none;
          padding: 12px 22px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: bold;
        }

        .remove-btn:hover {
          background: #dc2626;
        }

        .total-box {
          background: #fff;
          padding: 25px;
          border-radius: 15px;
          margin-top: 35px;
          box-shadow: 0 8px 20px rgba(0,0,0,.08);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .total-box h2 {
          color: #16a34a;
          font-size: 32px;
        }

        .checkout-btn {
          background: #16a34a;
          color: white;
          border: none;
          padding: 15px 35px;
          font-size: 18px;
          font-weight: bold;
          border-radius: 10px;
          cursor: pointer;
        }

        .checkout-btn:hover {
          background: #15803d;
        }

        @media (max-width: 700px) {
          .cart-card {
            flex-direction: column;
            align-items: flex-start;
          }

          .total-box {
            flex-direction: column;
            gap: 20px;
            align-items: flex-start;
          }
        }
      `}</style>

      <div className="cart-page">
        <h1 className="cart-title">Shopping Cart</h1>

        {cart.length === 0 ? (
          <h2>Your Cart is Empty</h2>
        ) : (
          <>
            {cart.map((item) => {
              const price = getPrice(item.price);
              const total = price * item.quantity;

              return (
                <div className="cart-card" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="details">
                    <h2>{item.name}</h2>

                    <p>
                      <strong>Price :</strong> ₹{price}
                    </p>

                    <div className="quantity-box">
                      <button
                        className="qty-btn"
                        onClick={() => decreaseQty(item.id)}
                      >
                        -
                      </button>

                      <span className="qty-number">{item.quantity}</span>

                      <button
                        className="qty-btn"
                        onClick={() => increaseQty(item.id)}
                      >
                        +
                      </button>
                    </div>

                    <h3>Product Total : ₹{total}</h3>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              );
            })}

            <div className="total-box">
              <h2>Grand Total : ₹{grandTotal}</h2>

              <button
                className="checkout-btn"
                onClick={() => alert("Proceed to Checkout")}
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default Cart;