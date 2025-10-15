import React, { useEffect, useState } from "react";
import styles from "./Dashboard.module.css";
import {
  addProduct,
  getAllProduct,
  getCategory,
  getFilteredData,
  updateProduct,
} from "../../common/api-helper";
import SkeletonLoader from "../../loaders/SkeletonLoader";
import Modal from "../../component/Modal/Modal";
import ViewProduct from "../../component/ProductModal/ViewProduct";
import EditProduct from "../../component/ProductModal/EditProduct";
import { toast } from "react-toastify";

const Dashboard = () => {
  const [data, setData] = useState([]); 
  const [allProducts, setAllProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [newProduct, setNewProduct] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
  });
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [modalType, setModalType] = useState("view");
  const [filterCategory, setFilterCategory] = useState("All");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const product = await getAllProduct();

        if (product) {
          setAllProducts(product);
          setData(product);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await getCategory();
        if (res) {
          setCategories(res);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearch(value);

    if (value.trim() === "") {
      setData(allProducts);
      return;
    }

    // 👇 Otherwise filter locally
    const filtered = allProducts.filter(
      (item) =>
        item.title.toLowerCase().includes(value) ||
        item.description.toLowerCase().includes(value) ||
        item.category.toLowerCase().includes(value)
    );

    setData(filtered);
  };

  const handleAddProductChange = (e) => {
    const { name, value } = e.target;
    setNewProduct({ ...newProduct, [name]: value });
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    const { title, price, description, category, image } = newProduct;

  
    if (!title?.trim()) {
      toast.warn("Title is required!");
      return;
    }
    if (!price || isNaN(price) || Number(price) <= 0) {
      toast.warn("Price must be a valid number greater than 0!");
      return;
    }
    if (!description?.trim()) {
      toast.warn("Description is required!");
      return;
    }
    if (!category?.trim()) {
      toast.warn("Category is required!"); 
      return;
    }
    if (!image?.trim()) {
      toast.warn("Image URL is required!");
      return;
    }
    const res = await addProduct(newProduct);
    if (!res) {
      toast.warn("Error adding product");
      return;
    }
    toast.success("Added Product Successfully!");
    const updatedItem = { id: res.id, ...newProduct };
    setData((prev) => [...prev, updatedItem]);
    setShowForm(false);
    setNewProduct({ title: "", price: "", description: "", category: "" });
  };

  const handleView = (product) => {
    setCurrentProduct(product);
    setShowModal(true);
    setModalType("view");
  };
  const handleUpdate = (product) => {
    setCurrentProduct(product);
    setShowModal(true);
    setModalType("edit");
  };
  const handleDelete = (product) => {
    const response = window.confirm(
      "Are you sure to delete selected product ?"
    );
    if (!response) {
      return;
    }
    const filtered = data.filter((p) => p !== product);
    setData(filtered);
  };
  const handleUpdateProduct = async (form) => {
    const { title, price, description, image, category, id } = form;
    const updatedBody = { title, price, description, image, category };

    try {
      const response = await updateProduct(id, updatedBody);
      setData((prevData) =>
        prevData.map((item) =>
          item.id === id ? { ...item, ...response } : item
        )
      );
      toast.success("Product updated successfully!");
      setShowModal(false);
    } catch (error) {
      toast.error("Failed to update product!");
      console.error(error);
    }
  };
  const handleFilterChange = async (e) => {
    const category = e.target.value;
    setFilterCategory(category);
    const res = await getFilteredData(category);
    setData(res);
  };
  const AllCategories = categories.map((cat, idx) => (
    <option key={idx} value={cat}>
      {cat}
    </option>
  ));
  return (
    <>
      <div className={styles.dashboard}>
        <div className={styles.topControls}>
          <button
            className={styles.addBtn}
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? "Cancel" : "Add Product"}
          </button>

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={handleSearch}
            className={styles.searchInput}
          />

          <select
            value={filterCategory}
            onChange={handleFilterChange}
            className={styles.filterSelect}
          >
            <option value="all">All Categories</option>
            {categories.map((cat, idx) => (
              <option key={idx} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {showForm && (
          <form className={styles.addForm} onSubmit={handleAddProduct}>
            <input
              type="text"
              name="title"
              placeholder="Title"
              value={newProduct.title}
              onChange={handleAddProductChange}
            />
            <input
              type="text"
              name="price"
              placeholder="Price"
              value={newProduct.price}
              onChange={handleAddProductChange}
            />
            <input
              type="text"
              name="description"
              placeholder="Description"
              value={newProduct.description}
              onChange={handleAddProductChange}
            />
            <input
              type="text"
              name="image"
              placeholder="Image URL"
              value={newProduct.image}
              onChange={handleAddProductChange}
            />
            <select
              name="category"
              value={newProduct.category}
              onChange={handleAddProductChange}
            >
              <option disabled value="">
                Select Category
              </option>
              {AllCategories}
            </select>

            <button type="submit" className={styles.submitBtn}>
              Add
            </button>
          </form>
        )}

        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Product Title</th>
                <th>Product Price</th>
                <th>Description</th>
                <th>Category</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody style={{ height: "80vh", overflowY: "scroll" }}>
              {loading ? (
                <SkeletonLoader asTable={true} />
              ) : data.length > 0 ? (
                data.map((product, idx) => (
                  <tr key={idx}>
                    <td>{product.title}</td>
                    <td>{product.price}</td>
                    <td>{product.description}</td>
                    <td>{product.category}</td>
                    <td>
                      <button
                        className={`${styles.actionBtn} ${styles.view}`}
                        onClick={() => handleView(product)}
                      >
                        View
                      </button>
                      <button
                        className={`${styles.actionBtn} ${styles.update}`}
                        onClick={() => handleUpdate(product)}
                      >
                        Update
                      </button>
                      <button
                        className={`${styles.actionBtn} ${styles.delete}`}
                        onClick={() => handleDelete(product)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className={styles.noData}>
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={modalType === "view" ? "View Product" : "Edit Product"}
      >
        {modalType === "view" ? (
          <ViewProduct product={currentProduct} />
        ) : (
          <EditProduct
            product={currentProduct}
            onSave={handleUpdateProduct}
            category={categories}
          />
        )}
      </Modal>
    </>
  );
};

export default Dashboard;
