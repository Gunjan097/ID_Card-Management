import { apiClient } from "./client";

export const loginSchool = async ({ email, password }) => {
  const { data } = await apiClient.post("/auth/schoolLogin", { email, password });
  return data;
};
