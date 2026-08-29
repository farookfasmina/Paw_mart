import api from "./axiosClient";

export const placeOrderApi = (payload) => api.post("/orders", payload).then((res) => res.data);
export const getMyOrdersApi = () => api.get("/orders/my").then((res) => res.data);
export const getOrderByIdApi = (id) => api.get(`/orders/${id}`).then((res) => res.data);
