import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import "./DefaultProduct.css";
import { toast } from "react-toastify";
import { useAuth } from "../../Context/Auth";

function DefaultProducts({ extraProducts }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const userRole = user?.role;

  const [defaultProducts, setDefaultProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [image, setImage] = useState(null);

  const limit = 10;

  // ---------------- FETCH PRODUCTS ----------------
  useEffect(() => {
    api
      .get("/products/getAllProducts", {
        params: {
          page: page,   
          limit: limit,
        },
      })
      .then((response) => {
        setDefaultProducts(response.data.data);
        setTotalPages(response.data.totalPages); 
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
      });
  }, [page]);

  const allProducts =
    page === 1
      ? [...defaultProducts, ...(extraProducts || [])]
      : defaultProducts;

  // ---------------- EDIT STATE ----------------
  const [showEditForm, setShowEditForm] = useState(false);
  const [updatedProduct, setUpdatedProducts] = useState({
    _id: "",
    title: "",
    price: "",
    description: "",
    category: "",
  });

  const handleEdit = (item) => {
    setUpdatedProducts(item);
    setShowEditForm(true);
  };

  const handleEditChange = (e) => {
    setUpdatedProducts({
      ...updatedProduct,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("title", updatedProduct.title);
    formData.append("price", updatedProduct.price);
    formData.append("description", updatedProduct.description);
    formData.append("category", updatedProduct.category);

    if (image) {
      formData.append("image", image);
    }

    api
      .put(`/products/updated/${updatedProduct._id}`, formData)
      .then((response) => {
        setDefaultProducts((prev) =>
          prev.map((item) =>
            item._id === updatedProduct._id ? response.data.data : item
          )
        );

         console.log("updated:", response.data.data);
            toast.success(response.data.message);

        setShowEditForm(false);
        setImage(null); 
      })
      .catch((error) => {
        const msg = error.response?.data?.message || "Update failed";
        toast.error(msg);
      });
  };

  const handleDelete = (id) => {
    api
      .delete(`/products/delete/${id}`)
      .then((res) => {
        setDefaultProducts((prev) =>
          prev.filter((item) => item._id !== id)
        );

        console.log("deleted:", res.data.data);
           toast.success(res.data.message);
      })
      .catch((error) => {
        const msg = error.response?.data?.message || "Delete failed";
        toast.error(msg);
      });
  };

  return (
    <div className="prod-card container">
      <div className="row mt-4">

        {allProducts.map((item) => (
          <div className="col-lg-4 col-md-6 col-12 mb-4" key={item._id}>
            <div className="card h-100">

              <img
                src={
                  item.image
                    ? `http://localhost:5000/uploads/${item.image}`
                    : "/placeholder.png"
                }
                className="card-img-top"
                alt={item.title}
              />

              <div className="card-body text-center">

                <h5>
                  {item.title?.length > 20
                    ? item.title.substring(0, 20) + "..."
                    : item.title}
                </h5>

                <p>
                  {item.description?.length > 40
                    ? item.description.substring(0, 40) + "..."
                    : item.description}
                </p>

                <p><strong>₹{item.price}</strong></p>
                <p>{item.category}</p>

                <button
                  className="btn btn-primary w-100 mb-2"
                  onClick={() => navigate(`/product/${item._id}`)}
                >
                  View Product
                </button>

                {userRole === "admin" && (
                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-danger flex-fill"
                      onClick={() => handleDelete(item._id)}
                    >
                      Delete
                    </button>

                    <button
                      className="btn btn-success flex-fill"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>
                  </div>
                )}

              </div>
            </div>
          </div>
        ))}

      </div>

      {/* ---------------- PAGINATION ---------------- */}
      <nav>
        <ul className="pagination justify-content-center mt-4">

          {/* PREVIOUS */}
          <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
            <button
              className="page-link"
              onClick={() => setPage(Math.max(page - 1, 1))}
            >
              &laquo;
            </button>
          </li>

          {[...Array(totalPages)].map((_, index) => {
            const num = index + 1;
            return (
              <li
                key={num}
                className={`page-item ${page === num ? "active" : ""}`}
              >
                <button className="page-link" onClick={() => setPage(num)}>
                  {num}
                </button>
              </li>
            );
          })}

          {/* NEXT */}
          <li className={`page-item ${page === totalPages ? "disabled" : ""}`}>
            <button
              className="page-link"
              onClick={() => setPage(page + 1)}
            >
              &raquo;
            </button>
          </li>

        </ul>
      </nav>

      {/* ---------------- EDIT FORM ---------------- */}
      {showEditForm && (
        <div className="edit-modal">
          <form className="edit-form" onSubmit={handleUpdate}>
            <h3>Edit Product</h3>

            <input
              type="text"
              name="title"
              value={updatedProduct.title}
              onChange={handleEditChange}
              placeholder="Title"
            />

            <input
              type="number"
              name="price"
              value={updatedProduct.price}
              onChange={handleEditChange}
              placeholder="Price"
            />

            <input
              type="text"
              name="category"
              value={updatedProduct.category}
              onChange={handleEditChange}
              placeholder="Category"
            />

            <input
              type="file"
              onChange={(e) => setImage(e.target.files[0])}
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
              value={updatedProduct.description}
              onChange={handleEditChange}
              placeholder="Description"
            />

            <div className="d-flex gap-2 mt-2">
              <button className="btn btn-primary" type="submit">
                Update
              </button>

              <button
                className="btn btn-secondary"
                type="button"
                onClick={() => setShowEditForm(false)}
              >
                Cancel
              </button>
            </div>

          </form>
        </div>
      )}
    </div>
  );
}

export default DefaultProducts;
