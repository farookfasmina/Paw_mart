import api from "./axiosClient";

export const getProductsApi = (params) => api.get("/products", { params }).then((res) => res.data);
export const getProductByIdApi = (id) => api.get(`/products/${id}`).then((res) => res.data);
export const createProductApi = (payload) => api.post("/products", payload).then((res) => res.data);
export const updateProductApi = (id, payload) => api.put(`/products/${id}`, payload).then((res) => res.data);
export const deleteProductApi = (id) => api.delete(`/products/${id}`).then((res) => res.data);
