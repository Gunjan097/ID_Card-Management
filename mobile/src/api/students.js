import { apiClient } from "./client";

export const fetchStudents = async (params) => {
  const { data } = await apiClient.get("/students", { params });
  return data;
};

export const fetchStudentById = async (id) => {
  const { data } = await apiClient.get(`/students/${id}`);
  return data;
};

export const createStudent = async (payload) => {
  const { data } = await apiClient.post("/students", payload);
  return data;
};

export const updateStudent = async (id, payload) => {
  const { data } = await apiClient.put(`/students/${id}`, payload);
  return data;
};

export const deleteStudents = async (ids) => {
  const { data } = await apiClient.delete("/students", { data: { ids } });
  return data;
};
