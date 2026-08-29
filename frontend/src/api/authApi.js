import api from "./axiosClient";

export const registerApi = (payload) => api.post("/auth/register", payload).then((res) => res.data);
export const verifyOtpApi = (payload) => api.post("/auth/verify-otp", payload).then((res) => res.data);
export const resendOtpApi = (payload) => api.post("/auth/resend-otp", payload).then((res) => res.data);
export const loginApi = (payload) => api.post("/auth/login", payload).then((res) => res.data);
export const getMeApi = () => api.get("/auth/me").then((res) => res.data);
