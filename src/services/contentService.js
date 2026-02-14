import apiClient from "./apiClient.js";

const getContent = async () => {
  const response = await apiClient.get("/content");
  return response.data;
};

export { getContent };
