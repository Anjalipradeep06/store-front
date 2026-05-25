import React, { useState, useEffect } from "react";
import "./ProductCart.css";
import api from "../../api/axios";

const ProductCart = () => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/mycart")
      .then((response) => {
        setCart(response.data?.data || []);
      })
      .catch((error) => {
        console.error("Error fetching cart:", error);
        setError("Failed to load cart items");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading cart...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="prod-card container">
      <div className="row mt-4">
        {cart.length === 0 ? (
          <p className="text-center">Your cart is empty</p>
        ) : (
          cart.map((item) => (
            <div className="col-lg-4 col-md-6 col-12 mb-4" key={item._id}>
              <div className="card h-100">

                <img
                  src={
                    item.product?.image
                      ? `http://localhost:5000/uploads/${item.product.image}`
                      : "/placeholder.png"
                  }
                  className="card-img-top"
                  alt={item.product?.title}
                />


                <div className="card-body text-center">

                  <h5>
                    {item.product?.title?.length > 20
                      ? item.product?.title.substring(0, 20) + "..."
                      : item.product?.title}
                  </h5>

                  <p>
                    {item.product?.description?.length > 40
                      ? item.product?.description.substring(0, 40) + "..."
                      : item.product?.description}
                  </p>

                  <p>
                    <strong>₹{item.product?.price}</strong>
                  </p>

                  <p>{item.product?.category}</p>

                  {/* optional remove button */}
                  <button className="btn btn-danger btn-sm mt-2">
                    Remove
                  </button>

                </div>

              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProductCart;