<script setup lang="ts">
import { onMounted } from "vue";
import ContentPanel from "./components/Content.vue";
import FolderTree from "./components/FolderTree.vue";
import { useExplorerStore } from "./stores/explorer.store";

const store = useExplorerStore();
onMounted(() => store.loadTree());
</script>

<template>
  <div class="app">
    <div class="titlebar">
      <span class="titlebar-icon">🗂️</span>
      <span>Windows Explorer</span>
    </div>
    <div class="explorer">
      <aside class="left-panel">
        <FolderTree />
      </aside>
      <div class="divider" />
      <main class="right-panel">
        <ContentPanel />
      </main>
    </div>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
body {
  font-family: "Segoe UI", system-ui, sans-serif;
  background: #f0f2f5;
}

.app {
  height: 100vh;
  display: flex;
  flex-direction: column;
}
.titlebar {
  height: 40px;
  background: #1a73e8;
  color: white;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 16px;
  font-size: 14px;
  font-weight: 600;
}
.titlebar-icon {
  font-size: 18px;
}
.explorer {
  flex: 1;
  display: flex;
  overflow: hidden;
}
.left-panel {
  width: 280px;
  min-width: 200px;
  border-right: 1px solid #ddd;
  background: #fafafa;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.divider {
  width: 1px;
  background: #ddd;
}
.right-panel {
  flex: 1;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
</style>
