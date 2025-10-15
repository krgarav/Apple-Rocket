import React, { useState } from "react";
import styles from "./EditProduct.module.css";

export default function EditProduct({ product, onSave, category = [] }) {
  const [form, setForm] = useState(product || {});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.field}>
        <label htmlFor="title" className={styles.label}>
          Title
        </label>
        <input
          id="title"
          type="text"
          name="title"
          value={form.title || ""}
          onChange={handleChange}
          className={styles.input}
          placeholder="Enter product title"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="description" className={styles.label}>
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={form.description || ""}
          onChange={handleChange}
          className={styles.textarea}
          placeholder="Enter product description"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="price" className={styles.label}>
          Price ($)
        </label>
        <input
          id="price"
          type="number"
          name="price"
          value={form.price || ""}
          onChange={handleChange}
          className={styles.input}
          placeholder="Enter price"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="image" className={styles.label}>
          Image URL
        </label>
        <input
          id="image"
          type="text"
          name="image"
          value={form.image || ""}
          onChange={handleChange}
          className={styles.input}
          placeholder="Enter image URL"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="category" className={styles.label}>
          Category
        </label>
        <select
          id="category"
          name="category"
          value={form.category || ""}
          onChange={handleChange}
          className={styles.select}
        >
          <option value="">Select a category</option>
          {category.map((cat, idx) => (
            <option key={idx} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" className={styles.button}>
        💾 Save Changes
      </button>
    </form>
  );
}
