import axios from "axios";

export const getAllProduct = async () => {
  try {
    const res = await axios.get("https://fakestoreapi.com/products");
    return res.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

export const addProduct = async (body) => {
  try {
    const res = await axios.post("https://fakestoreapi.com/products", { body });
    return res.data;
  } catch (error) {
    console.error("Error adding products:", error);
    return [];
  }
};

export const updateProduct = async (id, body) => {
  try {
    const res = await axios.put(
      `https://fakestoreapi.com/products/${id}`,
      body
    );
    return res.data;
  } catch (error) {
    console.error("Error updating products:", error);
    return [];
  }
};

export const getCategory = async () => {
  try {
    const res = await axios.get("https://fakestoreapi.com/products/categories");
    return res.data;
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
};

export const getFilteredData = async (filter) => {
  try {
    const filterUrl =
      filter === "all"
        ? "https://fakestoreapi.com/products/"
        : `https://fakestoreapi.com/products/category/${filter}`;
    const res = await axios.get(filterUrl);
    return res.data;
  } catch (error) {
    console.error("Error fetching filtered Data:", error);
    return [];
  }
};
