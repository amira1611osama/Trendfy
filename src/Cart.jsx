// Cart.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  const saveCart = (updatedCart) => {
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCart(updatedCart);
  };

  const updateQuantity = (id, change) => {
    let updatedCart = cart
      .map((item) => {
        if (item.id === id) {
          const newQty = item.qty + change;
          return { ...item, qty: newQty };
        }
        return item;
      })
      .filter((item) => item.qty > 0);
    saveCart(updatedCart);
  };

  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    saveCart(updatedCart);
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="container" style={{ marginTop: "100px" }}>
      <div className="row">
        {/* Cart items */}
        <div className="col-md-8">
          <table className="table align-middle">
            <thead className="table-success">
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th style={{ width: "150px" }}>Quantity</th>
                <th>Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cart.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center">
                    Your cart is empty.
                  </td>
                </tr>
              ) : (
                cart.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <img
                        src={item.img}
                        width="60"
                        className="me-2"
                        alt={item.title}
                      />
                      {item.title}
                    </td>
                    <td>${item.price}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        {" "}
                        −
                      </button>
                      <span className="mx-2">{item.qty}</span>
                      <button
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        +
                      </button>
                    </td>
                    <td>${(item.price * item.qty).toFixed(2)}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => removeItem(item.id)}
                      >
                        &times;
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Order summary */}
        <div className="col-md-4">
          <div className="card p-3">
            <h5>Order Summary</h5>
            <hr />
            <p>
              Subtotal: <span>${subtotal.toFixed(2)}</span>
            </p>
            <p>
              Shipping: <span className="text-success">Free</span>
            </p>
            <h5>
              Total: <span>${subtotal.toFixed(2)}</span>
            </h5>
            <button
              className="btn btn-success w-100 mt-3"
              onClick={() => navigate("/login")}
            >
              CHECKOUT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
