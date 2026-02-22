<script setup lang="ts">
const props = defineProps<{
  id: number;
  text: string;
  done: boolean; // 将作为 v-model:done 的 prop
}>();

const emit = defineEmits<{
  (e: "remove", id: number): void;
  (e: "update:done", value: boolean): void; // v-model:done 对应的更新事件
}>();

function onToggle(e: Event) {
  const target = e.target as HTMLInputElement;
  emit("update:done", target.checked);
}

function onRemove() {
  emit("remove", props.id);
}
</script>

<template>
  <li class="item">
    <input type="checkbox" :checked="done" @change="onToggle" />

    <span class="text" :class="{ done: done }">
      {{ text }}
    </span>

    <button class="btn danger" @click="onRemove">删除</button>
  </li>
</template>

<style scoped>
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
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.done {
  text-decoration: line-through;
  color: #6e7781;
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