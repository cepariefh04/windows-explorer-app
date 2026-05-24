import { Pool } from "pg";
import type { FileNode, FolderNode } from "../db/schema";

const pool = new Pool({
  user: process.env.USER,
  host: process.env.HOST,
  database: process.env.DATABASE,
  password: process.env.PASSWORD,
  port: 5432,
});

export class FolderRepository {
  async getAllFolders(): Promise<FolderNode[]> {
    const result = await pool.query<FolderNode>(
      "SELECT id, name, parent_id, created_at FROM folders ORDER BY name ASC",
    );
    return result.rows;
  }

  async getChildrenById(parentId: number): Promise<FolderNode[]> {
    const result = await pool.query<FolderNode>(
      "SELECT id, name, parent_id, created_at FROM folders WHERE parent_id = $1 ORDER BY name ASC",
      [parentId],
    );
    return result.rows;
  }

  async getFilesByFolderId(folderId: number): Promise<FileNode[]> {
    const result = await pool.query<FileNode>(
      "SELECT id, name, folder_id, size, created_at FROM files WHERE folder_id = $1 ORDER BY name ASC",
      [folderId],
    );
    return result.rows;
  }

  async searchFolders(query: string): Promise<FolderNode[]> {
    const result = await pool.query<FolderNode>(
      "SELECT id, name, parent_id, created_at FROM folders WHERE name ILIKE $1 ORDER BY name ASC",
      [`%${query}%`],
    );
    return result.rows;
  }
}
