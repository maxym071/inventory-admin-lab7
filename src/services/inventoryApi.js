import axios from "axios";

const API_BASE_URL = "http://localhost:5000";

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const getImageUrl = (id) => `${API_BASE_URL}/inventory/${id}/photo`;

export const getAllInventory = async () => {
  const response = await api.get("/inventory");
  return response.data;
};

export const getInventoryById = async (id) => {
  const response = await api.get(`/inventory/${id}`);
  return response.data;
};

export const createInventory = async ({ inventory_name, description, photo }) => {
  const formData = new FormData();
  formData.append("inventory_name", inventory_name);
  formData.append("description", description || "");
  if (photo) {
    formData.append("photo", photo);
  }

  const response = await api.post("/register", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const updateInventoryText = async (id, data) => {
  const response = await api.put(`/inventory/${id}`, {
    inventory_name: data.inventory_name,
    description: data.description,
  });
  return response.data;
};

export const updateInventoryPhoto = async (id, photo) => {
  const formData = new FormData();
  formData.append("photo", photo);

  const response = await api.put(`/inventory/${id}/photo`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const deleteInventory = async (id) => {
  const response = await api.delete(`/inventory/${id}`);
  return response.data;
};