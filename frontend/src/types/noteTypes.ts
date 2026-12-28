import type React from "react";

export interface CreateNoteData {
  title: string;
  content: string;
}

export interface NoteData {
  _id: string;
  title: string;
  content: string;
  user: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface GetMyNotesResponse {
  status: string;
  result: number;
  data: {
    data: NoteData[];
  };
}

export interface CreateNoteProps {
  setIsNew: React.Dispatch<React.SetStateAction<boolean>>;
  setNotes: React.Dispatch<React.SetStateAction<NoteData[]>>;
}

export interface NoteProps {
  note: NoteData;
  setNotes: React.Dispatch<React.SetStateAction<NoteData[]>>;
}

export interface UpdateNoteProps {
  noteId: string;
  setIsUpdate: React.Dispatch<React.SetStateAction<boolean>>;
  setNotes: React.Dispatch<React.SetStateAction<NoteData[]>>;
  currentTitle: string;
  currentContent: string;
}

export interface UpdateNoteData {
  title: string;
  content: string;
}
