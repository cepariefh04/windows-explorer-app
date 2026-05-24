import { defineStore } from "pinia";
import { ref } from "vue";
import { folderApi } from "../services/api";
import type { FolderContents, FolderNode } from "../types";

export const useExplorerStore = defineStore("explorer", () => {
  const tree = ref<FolderNode[]>([]);
  const selectedFolder = ref<FolderNode | null>(null);
  const contents = ref<FolderContents>({ folders: [], files: [] });
  const openFolderIds = ref<Set<number>>(new Set());
  const isLoading = ref(false);

  async function loadTree() {
    tree.value = await folderApi.getTree();
  }

  async function selectFolder(folder: FolderNode) {
    selectedFolder.value = folder;
    isLoading.value = true;
    contents.value = await folderApi.getFolderContents(folder.id);
    console.log(contents.value);

    isLoading.value = false;
  }

  function toggleFolder(id: number) {
    if (openFolderIds.value.has(id)) {
      openFolderIds.value.delete(id);
    } else {
      openFolderIds.value.add(id);
    }
  }

  return {
    tree,
    selectedFolder,
    contents,
    openFolderIds,
    isLoading,
    loadTree,
    selectFolder,
    toggleFolder,
  };
});
