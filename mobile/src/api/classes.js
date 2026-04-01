import { apiClient } from "./client";

export const fetchClasses = async () => {
  const { data } = await apiClient.get("/classes");
  return data.classes || [];
};

export const createClass = async (className) => {
  const { data } = await apiClient.post("/classes", { className });
  return data;
};

export const deleteClass = async (className) => {
  const { data } = await apiClient.delete(`/classes/${encodeURIComponent(className)}`);
  return data;
};
