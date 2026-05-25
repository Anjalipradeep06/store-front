import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import "./viewProduct.css";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const ViewProduct = () => {
  const [product, setProduct] = useState({});
  const [imgLoading, setImgLoading] = useState(true);

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get(`/products/viewProduct/${id}`)
      .then((response) => {
        console.log("single product:", response.data);
        setProduct(response.data.data);
        setImgLoading(true); // reset loader when new product loads
      })
      .catch((error) => {
        console.log("error showing single product", error);
      });
  }, [id]);

  const handleBack = () => {
    navigate("/");
  };
 const handleAddWishlist = () => {
  api.post("/addlist", {
    productId: product._id   
  })
  .then((res) => {
    console.log(res);
    
    console.log("Wishlist added:", res.data.data);
    toast.success(res.data.message);
  })
  .catch((err) => {
    console.log("Wishlist error:", err.response?.data);
  });
};

const handleAddCart = () => {
  api.post("/createCart", {
    productId: product._id,
    quantity: 1
  })
  .then((res) => {
    
    console.log("cart added:", res.data.data);
    toast.success(res.data.message);
  })
  .catch((err) => {
    console.log("Cart error:", err.response?.data);
  });
};


  return (
    <div className="product-container">
      <div className="mb-3 product-card">
        <div className="sec-part">

          <div className="box1">
            {imgLoading && <h2 className="img-loader">Loading...</h2>}

            <img
              src={
                product.image
                  ? `http://localhost:5000/uploads/${product.image}`
                  : "/placeholder.png"
              }
              className="card-image"
              alt={product.title || "product"}
              onLoad={() => setImgLoading(false)}
              onError={() => setImgLoading(false)}
              style={{ display: imgLoading ? "none" : "block" }}
            />
          </div>

          <div className="col-md-8 box2">
            <div className="card-body">

              <h5 className="card-title">
                {product.title?.length > 90
                  ? product.title.substring(0, 90) + "..."
                  : product.title}
              </h5>

              <p className="card-text">
                {product.description?.length > 140
                  ? product.description.substring(0, 140) + "..."
                  : product.description}
              </p>

              <h6 className="price">₹{product.price}</h6>

              <p className="text-muted">
                {product.category}
              </p>

              <button
                className="get-btn btn danger"
                onClick={handleBack}
              >
                Get Back
              </button>

              <div className="adding">
                <button
                  className="wish-btn"
                  onClick={handleAddWishlist}
                ><div className="wishlist-image">
          <img className="wish-logo" src="/images/wishlist.jpg" alt="" /></div>
                </button>
                

                <button
                  className="cart-btn"
                  onClick={handleAddCart}
                >
                 <div className="cart-image"><img className="cart-logo" src="/images/product cart.png" alt="" /></div>
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ViewProduct;
