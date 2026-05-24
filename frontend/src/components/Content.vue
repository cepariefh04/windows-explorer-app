<script setup lang="ts">
import { useExplorerStore } from "../stores/explorer.store";

const store = useExplorerStore();

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("id-ID", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
</script>

<template>
  <div class="content-panel">
    <div v-if="!store.selectedFolder" class="empty-state">
      <div class="empty-icon">📂</div>
      <p>Select a folder to view its contents</p>
    </div>

    <template v-else>
      <div class="panel-header">
        <span class="header-icon">📁</span>
        <span class="header-title">{{ store.selectedFolder.name }}</span>
      </div>

      <div v-if="store.isLoading" class="empty-state">Loading...</div>

      <div v-else class="content-list">
        <div
          v-if="
            store.contents.folders.length === 0 &&
            store.contents.files.length === 0
          "
          class="empty-state"
        >
          This folder is empty
        </div>

        <template v-else>
          <div class="section-label" v-if="store.contents.folders.length">
            Folders
          </div>
          <div
            v-for="folder in store.contents.folders"
            :key="`folder-${folder.id}`"
            class="item"
            @click="store.selectFolder({ ...folder, children: [] })"
          >
            <span class="item-icon">📁</span>
            <div class="item-info">
              <span class="item-name">{{ folder.name }}</span>
              <span class="item-date">{{ formatDate(folder.created_at) }}</span>
            </div>
          </div>

          <div class="section-label" v-if="store.contents.files.length">
            Files
          </div>
          <div
            v-for="file in store.contents.files"
            :key="`file-${file.id}`"
            class="item"
          >
            <span class="item-icon">📄</span>
            <div class="item-info">
              <span class="item-name">{{ file.name }}</span>
              <span class="item-meta"
                >{{ formatDate(file.created_at) }} ·
                {{ formatSize(file.size) }}</span
              >
            </div>
          </div>
        </template>
      </div>
    </template>
  </div>
</template>

<style scoped>
.content-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #fff;
}
.panel-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-bottom: 1px solid #e0e0e0;
  font-weight: 600;
  font-size: 14px;
  background: #f8f9fa;
}
.header-icon {
  font-size: 18px;
}
.content-list {
  flex: 1;
  overflow-y: auto;
  padding: 8px;
}
.section-label {
  font-size: 11px;
  font-weight: 600;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 8px 8px 4px;
}
.item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px;
  border-radius: 6px;
  cursor: pointer;
}
.item:hover {
  background: #f0f4ff;
}
.item-icon {
  font-size: 22px;
  flex-shrink: 0;
}
.item-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.item-name {
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.item-date,
.item-meta {
  font-size: 11px;
  color: #888;
}
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  gap: 8px;
  color: #999;
  font-size: 14px;
}
.empty-icon {
  font-size: 48px;
}
</style>
