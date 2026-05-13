import axios from "axios"
import keycloak from "../auth/keycloak"

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

api.interceptors.request.use((config) => {
  const token = keycloak.token;
  console.log("TOKEN:", token);
  if (token) {
    config.headers.Authorization = `Bearer ${keycloak.token}`
  }

  return config
})

export default api

