import type { FolderContents, FolderNode, FolderTreeNode } from "../db/schema";
import type { FolderRepository } from "../repositories/folderRepository";

export class FolderService {
  constructor(private readonly repository: FolderRepository) {}

  async getFolderTree(): Promise<FolderTreeNode[]> {
    const folders = await this.repository.getAllFolders();
    return this.buildTree(folders);
  }

  async getFolderContents(folderId: number): Promise<FolderContents> {
    const [folders, files] = await Promise.all([
      this.repository.getChildrenById(folderId),
      this.repository.getFilesByFolderId(folderId),
    ]);
    return { folders, files };
  }

  async searchFolders(query: string): Promise<FolderNode[]> {
    return this.repository.searchFolders(query);
  }

  private buildTree(folders: FolderNode[]): FolderTreeNode[] {
    const map = new Map<number, FolderTreeNode>();
    const roots: FolderTreeNode[] = [];

    for (const folder of folders) {
      map.set(folder.id, { ...folder, children: [] });
    }

    for (const node of map.values()) {
      if (node.parent_id === null) {
        roots.push(node);
      } else {
        map.get(node.parent_id)?.children.push(node);
      }
    }

    return roots;
  }
}
