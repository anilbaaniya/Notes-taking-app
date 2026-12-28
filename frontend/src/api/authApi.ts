import axios from "axios";
import type { LoginData, SignUpData } from "../types/auth";
const API = import.meta.env.VITE_API_URL || "";

export const signUp = async (data: SignUpData) => {
  console.log(API);
  const response = await axios.post(`${API}/api/v1/users/signup`, data, {
    withCredentials: true,
  });
  return response;
};

export const login = async (data: LoginData) => {
  const response = await axios.post(`${API}/api/v1/users/login`, data, {
    withCredentials: true,
  });
  return response;
};
