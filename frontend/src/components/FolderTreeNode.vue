<script setup lang="ts">
import { computed } from "vue";
import { useExplorerStore } from "../stores/explorer.store";
import type { FolderNode } from "../types";

const props = defineProps<{ folder: FolderNode; depth?: number }>();

const store = useExplorerStore();
const isOpen = computed(() => store.openFolderIds.has(props.folder.id));
const isSelected = computed(() => store.selectedFolder?.id === props.folder.id);
const hasChildren = computed(() => props.folder.children.length > 0);
const indent = computed(() => (props.depth ?? 0) * 16);

function handleClick() {
  if (hasChildren.value) store.toggleFolder(props.folder.id);
  store.selectFolder(props.folder);
}
</script>

<template>
  <div>
    <div
      class="folder-item"
      :class="{ selected: isSelected }"
      :style="{ paddingLeft: `${indent + 8}px` }"
      @click="handleClick"
    >
      <span class="arrow" :class="{ open: isOpen, hidden: !hasChildren }"
        >▶</span
      >
      <span class="icon">📁</span>
      <span class="name">{{ folder.name }}</span>
    </div>

    <div v-if="isOpen && hasChildren">
      <FolderTreeNode
        v-for="child in folder.children"
        :key="child.id"
        :folder="child"
        :depth="(depth ?? 0) + 1"
      />
    </div>
  </div>
</template>

<style scoped>
.folder-item {
  display: flex;
  align-items: center;
  gap: 4px;
  padding-top: 4px;
  padding-bottom: 4px;
  padding-right: 8px;
  cursor: pointer;
  border-radius: 4px;
  user-select: none;
  white-space: nowrap;
}
.folder-item:hover {
  background: #e8f0fe;
}
.folder-item.selected {
  background: #d2e3fc;
  font-weight: 500;
}
.arrow {
  font-size: 10px;
  transition: transform 0.15s;
  width: 12px;
}
.arrow.open {
  transform: rotate(90deg);
}
.arrow.hidden {
  visibility: hidden;
}
.icon {
  font-size: 16px;
}
.name {
  font-size: 13px;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
