import React, { useState, useEffect } from "react";
import "./Home.css";
import DefaultProducts from "../../components/ProductCard/DefaultProduct";
import "bootstrap/dist/css/bootstrap.min.css";
import api from "../../api/axios";
import { toast } from "react-toastify";
import { useAuth } from "../../Context/Auth";
function Home() {
  const [showForm, setShowForm] = useState(false);
  const [products, setProducts] = useState([]);
  const { user } = useAuth();
const userRole = user?.role;


  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
  });

  const [image, setImage] = useState(null);

  // ✅ FETCH PRODUCTS (on load)
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    api
      .get("/products/getAllProducts")
      .then((res) => {
        setProducts(res.data.data);
      })
      .catch((err) => console.log(err));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // ✅ ADD PRODUCT
  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("title", formData.title);
    data.append("price", formData.price);
    data.append("description", formData.description);
    data.append("category", formData.category);

    if (image) {
      data.append("image", image);
    }

    api
      .post("/products/createProduct", data)
      .then((res) => {
            console.log("created product:", res.data.data);

        toast.success(res.data.message);
console.log(res);
    
        setShowForm(false);

        // ✅ REFRESH FROM BACKEND
        fetchProducts();

        // reset form
        setFormData({
          title: "",
          price: "",
          description: "",
          category: "",
        });
        setImage(null);
      })
      .catch((error) => {
    const msg = error.response?.data?.message || "Something went wrong";
    toast.error(msg); 
      });
  };

  return (
    
    <div className="home-box">

      {/* ADD BUTTON */}
      {userRole==="admin"&& (
      <button
        className="add-button"
        onClick={() => setShowForm(true)}
      >
        + Add Product
      </button>
      )}

      {/* ✅ PASS PRODUCTS DIRECTLY */}
      <DefaultProducts
        products={products}
        setProducts={setProducts}
      />

      {/* MODAL FORM */}
      {showForm && (
        <div className="modal d-block">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">

              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title">Add Product</h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setShowForm(false)}
                ></button>
              </div>

              <div className="modal-body">
                <form onSubmit={handleSubmit}>

                  <input
                    type="text"
                    name="title"
                    className="form-control mb-2"
                    placeholder="Title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="number"
                    name="price"
                    className="form-control mb-2"
                    placeholder="Price"
                    value={formData.price}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="text"
                    name="category"
                    className="form-control mb-2"
                    placeholder="Category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="file"
                    className="form-control mb-2"
                    onChange={(e) => setImage(e.target.files[0])}
                    required
                  />
                   {image && (
              <img
                src={URL.createObjectURL(image)}
                alt="preview"
                style={{ width: "100%", height: "150px", objectFit: "cover" }}
              />
            )}

                  <textarea
                    name="description"
                    className="form-control mb-2"
                    placeholder="Description"
                    value={formData.description}
                    onChange={handleChange}
                  />

                  <button type="submit" className="btn btn-success w-100">
                    Save Product
                  </button>

                </form>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
