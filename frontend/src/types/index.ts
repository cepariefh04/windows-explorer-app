export type FolderNode = {
  id: number;
  name: string;
  parent_id: number | null;
  created_at: string;
  children: FolderNode[];
};

export type FileItem = {
  id: number;
  name: string;
  folder_id: number;
  size: number;
  created_at: string;
};

export type FolderContents = {
  folders: Omit<FolderNode, "children">[];
  files: FileItem[];
};
