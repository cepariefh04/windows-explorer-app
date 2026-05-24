import axios from "axios";
import type { FolderContents, FolderNode } from "../types";

const api = axios.create({
  baseURL: "http://localhost:3000/api/v1",
});

export const folderApi = {
  getTree(): Promise<FolderNode[]> {
    return api.get("/folders/tree").then((res) => res.data);
  },

  getFolderContents(id: number): Promise<FolderContents> {
    return api.get(`/folders/${id}/contents`).then((r) => r.data);
  },

  search(q: string): Promise<FolderNode[]> {
    return api.get("/folders/search", { params: { q } }).then((r) => r.data);
  },
};
