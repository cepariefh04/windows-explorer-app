<script setup lang="ts">
import { ref, watch } from "vue";
import { folderApi } from "../services/api";
import { useExplorerStore } from "../stores/explorer.store";
import type { FolderNode } from "../types";
import FolderTreeNode from "./FolderTreeNode.vue";

const store = useExplorerStore();
const searchQuery = ref("");
const searchResults = ref<FolderNode[]>([]);
const isSearching = ref(false);

let debounceTimer: ReturnType<typeof setTimeout>;

watch(searchQuery, (q) => {
  clearTimeout(debounceTimer);
  if (!q.trim()) {
    searchResults.value = [];
    isSearching.value = false;
    return;
  }
  debounceTimer = setTimeout(async () => {
    isSearching.value = true;
    const raw = await folderApi.search(q.trim());
    searchResults.value = Array.isArray(raw) ? raw : [];
    isSearching.value = false;
  }, 300);
});
</script>

<template>
  <div class="folder-tree">
    <div class="search-box">
      <input v-model="searchQuery" placeholder="Search folders..." />
    </div>

    <div class="tree-body">
      <template v-if="isSearching">
        <div class="empty-state">Searching...</div>
      </template>

      <template v-else-if="searchQuery.trim() && searchResults.length === 0">
        <div class="empty-state">No results found</div>
      </template>

      <template v-else-if="searchQuery.trim()">
        <div
          v-for="folder in searchResults"
          :key="folder.id"
          class="search-result"
          :class="{ selected: store.selectedFolder?.id === folder.id }"
          @click="store.selectFolder(folder)"
        >
          <span>📁</span>
          <span>{{ folder.name }}</span>
        </div>
      </template>

      <template v-else>
        <FolderTreeNode
          v-for="folder in store.tree"
          :key="folder.id"
          :folder="folder"
          :depth="0"
        />
      </template>
    </div>
  </div>
</template>

<style scoped>
.folder-tree {
  display: flex;
  flex-direction: column;
  height: 100%;
}
.search-box {
  padding: 8px;
  border-bottom: 1px solid #e0e0e0;
}
.search-box input {
  width: 100%;
  padding: 6px 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 13px;
  box-sizing: border-box;
}
.tree-body {
  flex: 1;
  overflow-y: auto;
  padding: 4px;
}
.empty-state {
  padding: 16px;
  text-align: center;
  color: #888;
  font-size: 13px;
}
.search-result {
  display: flex;
  gap: 6px;
  align-items: center;
  padding: 5px 8px;
  cursor: pointer;
  border-radius: 4px;
  font-size: 13px;
}
.search-result:hover {
  background: #e8f0fe;
}
.search-result.selected {
  background: #d2e3fc;
  font-weight: 500;
}
</style>
