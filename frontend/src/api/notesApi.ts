import axios, { type AxiosResponse } from "axios";
import type {
  CreateNoteData,
  GetMyNotesResponse,
  UpdateNoteData,
} from "../types/noteTypes";
const API = import.meta.env.VITE_API_URL || "";

export const getMyNotes = async () => {
  const response = await axios.get<GetMyNotesResponse>(
    `${API}/api/v1/notes/my-notes`,
    {
      withCredentials: true,
    },
  );
  console.log(response);
  return response;
};

export const createMyNote = async (
  data: CreateNoteData,
): Promise<AxiosResponse> => {
  const response = await axios.post(`${API}/api/v1/notes`, data, {
    withCredentials: true,
  });
  return response;
};

export const updateMyNote = async (
  data: UpdateNoteData,
  id: string,
): Promise<AxiosResponse> => {
  const response = await axios.patch(`${API}/api/v1/notes/${id}`, data, {
    withCredentials: true,
  });
  return response;
};

export const deleteMyNote = async (id: string) => {
  const response = await axios.delete(`${API}/api/v1/notes/${id}`, {
    withCredentials: true,
  });
  return response;
};
