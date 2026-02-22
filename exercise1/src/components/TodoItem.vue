<script setup lang="ts">
import { nextTick, ref, watch } from "vue";

const props = defineProps<{
  id: number;
}>();

const emit = defineEmits<{
  (e: "remove", id: number): void;
}>();

const done = defineModel<boolean>("done", { default: false });
const text = defineModel<string>("text", { default: "" });

function onRemove() {
  emit("remove", props.id);
}

/** 编辑状态 */
const isEditing = ref(false);
const draftText = ref(text.value);
const editInputEl = ref<HTMLInputElement | null>(null);

watch(text, (newText) => {
  if (!isEditing.value) draftText.value = newText;
});

async function startEdit() {
  isEditing.value = true;
  draftText.value = text.value;
  await nextTick();
  editInputEl.value?.focus();
}

function cancelEdit() {
  draftText.value = text.value;
  isEditing.value = false;
}

function commitEdit() {
  const newText = draftText.value.trim();

  if (!newText) {
    cancelEdit();
    return;
  }

  if (newText === text.value) {
    isEditing.value = false;
    return;
  }

  text.value = newText;
  isEditing.value = false;
}
</script>

<template>
  <li class="item">
    <input type="checkbox" v-model="done" />

    <span
      v-if="!isEditing"
      class="text"
      :class="{ done: done }"
      @dblclick="startEdit"
      title="双击编辑"
    >
      {{ text }}
    </span>

    <input
      v-else
      ref="editInputEl"
      class="edit-input"
      v-model="draftText"
      @keydown.enter="commitEdit"
      @keydown.esc="cancelEdit"
      @blur="commitEdit"
    />

    <button class="btn danger" @click="onRemove">删除</button>
  </li>
</template>

<style scoped>
/* 你的样式可保持不变 */
.item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border: 1px solid #d0d7de;
  border-radius: 10px;
}

.text {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.done {
  text-decoration: line-through;
  color: #6e7781;
}

.edit-input {
  flex: 1;
  height: 32px;
  padding: 0 10px;
  border: 1px solid #0969da;
  border-radius: 8px;
  outline: none;
}

.btn {
  height: 36px;
  padding: 0 12px;
  border: 1px solid #d0d7de;
  border-radius: 8px;
  background: #fff;
  cursor: pointer;
  color: #000;
}

.danger {
  border-color: #ffcccc;
  color: #b42318;
}
</style>