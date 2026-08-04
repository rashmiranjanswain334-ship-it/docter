import axiosInstance from "./axiosInstance";

// Auth
export const registerApi = (data) => axiosInstance.post("/auth/register", data);
export const loginApi = (data) => axiosInstance.post("/auth/login", data);
export const getMeApi = () => axiosInstance.get("/auth/me");

// Doctors
export const getDoctorsApi = (params) => axiosInstance.get("/doctors", { params });
export const getDoctorByIdApi = (id) => axiosInstance.get(`/doctors/${id}`);
export const createDoctorApi = (data) => axiosInstance.post("/doctors", data);
export const updateDoctorApi = (id, data) => axiosInstance.put(`/doctors/${id}`, data);
export const deleteDoctorApi = (id) => axiosInstance.delete(`/doctors/${id}`);

// Appointments
export const bookAppointmentApi = (data) => axiosInstance.post("/appointments", data);
export const getAppointmentsApi = (params) => axiosInstance.get("/appointments", { params });
export const getAppointmentByIdApi = (id) => axiosInstance.get(`/appointments/${id}`);
export const updateAppointmentApi = (id, data) => axiosInstance.put(`/appointments/${id}`, data);
export const deleteAppointmentApi = (id) => axiosInstance.delete(`/appointments/${id}`);

// Payments
export const createOrderApi = (data) => axiosInstance.post("/payments/create-order", data);
export const verifyPaymentApi = (data) => axiosInstance.post("/payments/verify", data);

// Prescriptions
export const createPrescriptionApi = (data) => axiosInstance.post("/prescriptions", data);
export const getPrescriptionApi = (appointmentId) => axiosInstance.get(`/prescriptions/${appointmentId}`);

// Admin
export const getAllPatientsApi = () => axiosInstance.get("/admin/patients");
export const getDashboardStatsApi = () => axiosInstance.get("/admin/stats");
