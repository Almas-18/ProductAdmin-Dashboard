import api from "./axios";

export const getProducts = async (limit, skip) => {
  const response = await api.get(
    `/products?limit=${limit}&skip=${skip}`
  );

  return response.data;
};

export const searchProducts = async (query, limit, skip, signal) => {
  const response = await api.get(
    `/products/search?q=${encodeURIComponent(query)}&limit=${limit}&skip=${skip}`,
    {
      signal,
    }
  );

  return response.data;
};

export const getCategories = async () => {
  const response = await api.get("/products/categories");

  return response.data;
};

export const getProductsByCategory = async (
  category,
  limit,
  skip
) => {
  const response = await api.get(
    `/products/category/${category}?limit=${limit}&skip=${skip}`
  );

  return response.data;
};

export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);

  return response.data;
};