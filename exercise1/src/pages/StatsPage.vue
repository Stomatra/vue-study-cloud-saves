<script setup lang="ts">
import { computed } from "vue";
import { useTodos } from "../composables/useTodos";

const { totalCount, doneCount, undoneCount } = useTodos({ storageKey: "vue-todo-v1" });

const doneRate = computed(() => {
  if (totalCount.value === 0) return 0;
  return Math.round((doneCount.value / totalCount.value) * 100);
});
</script>

<template>
  <section>
    <h2>Stats</h2>
    <ul>
      <li>总数：{{ totalCount }}</li>
      <li>已完成：{{ doneCount }}</li>
      <li>未完成：{{ undoneCount }}</li>
      <li>完成率：{{ doneRate }}%</li>
    </ul>
  </section>
</template>