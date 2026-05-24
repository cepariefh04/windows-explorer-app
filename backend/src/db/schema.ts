export interface FolderNode {
  id: number;
  name: string;
  parent_id: number | null;
  created_at: string;
}

export interface FileNode {
  id: number;
  name: string;
  folder_id: number;
  created_at: string;
  size: number;
}

export interface FolderTreeNode extends FolderNode {
  children: FolderTreeNode[];
}

export interface FolderContents {
  folders: FolderNode[];
  files: FileNode[];
}
