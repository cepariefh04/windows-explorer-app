import { cors } from "@elysia/cors";
import { Elysia, t } from "elysia";
import { FolderRepository } from "./repositories/folderRepository";
import { FolderService } from "./services/folderService";

const folderRepository = new FolderRepository();
const folderService = new FolderService(folderRepository);

const app = new Elysia()
  .use(cors())
  .get("/api/v1/folders/tree", () => {
    return folderService.getFolderTree();
  })
  .get(
    "/api/v1/folders/search",
    ({ query }) => {
      const q = query.q?.trim();
      if (!q) return [];
      return folderService.searchFolders(q);
    },
    {
      query: t.Object({ q: t.Optional(t.String()) }),
    },
  )
  .get(
    "/api/v1/folders/:id/contents",
    ({ params }) => {
      return folderService.getFolderContents(Number(params.id));
    },
    {
      params: t.Object({ id: t.Numeric() }),
    },
  )
  .listen(3000);

console.log(`Server berjalan di http://localhost:${app.server?.port}`);
