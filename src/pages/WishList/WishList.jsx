import React, { useState, useEffect } from "react";
import './WishList.css';
import api from "../../api/axios";

const WishList = () => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  useEffect(() => {
    api
      .get("/mylist")
      .then((response) => {
        setList(response.data?.data || []);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load wishlist");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="prod-card container">
      <div className="row mt-4">
        {list.map((item) => (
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
                    ? item.product.title.substring(0, 20) + "..."
                    : item.product?.title}
                </h5>

                <p>
                  {item.product?.description?.length > 40
                    ? item.product.description.substring(0, 40) + "..."
                    : item.product?.description}
                </p>

                <p><strong>₹{item.product?.price}</strong></p>
                <p>{item.product?.category}</p>
                <button className="btn btn-danger btn-sm mt-2">
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishList;