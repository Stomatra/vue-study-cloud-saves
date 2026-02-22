<script setup lang="ts">
import TodoItem from "../components/TodoItem.vue";
import { useTodos } from "../composables/useTodos";

const {
  inputText,
  filter,
  filteredTodos,
  totalCount,
  doneCount,
  undoneCount,
  addTodo,
  removeTodo,
  markAll,
  clearDone,
  renameAll,
} = useTodos({ storageKey: "vue-todo-v1" });
</script>

<template>
  <section>
    <header class="header">
      <h2>Todos</h2>
      <p class="meta">
        总数 {{ totalCount }} / 已完成 {{ doneCount }} / 未完成 {{ undoneCount }}
      </p>
    </header>

    <section class="input-row">
      <input
        v-model="inputText"
        class="input"
        placeholder="输入待办，回车添加"
        @keydown.enter="addTodo"
      />
      <button class="btn" @click="addTodo" :disabled="!inputText.trim()">
        添加
      </button>
    </section>

    <section class="toolbar">
      <button class="btn" :class="{ active: filter === 'all' }" @click="filter = 'all'">
        全部
      </button>
      <button class="btn" :class="{ active: filter === 'active' }" @click="filter = 'active'">
        未完成
      </button>
      <button class="btn" :class="{ active: filter === 'done' }" @click="filter = 'done'">
        已完成
      </button>

      <div class="spacer"></div>

      <button class="btn" @click="markAll(true)" :disabled="totalCount === 0">全部完成</button>
      <button class="btn" @click="markAll(false)" :disabled="totalCount === 0">全部未完成</button>

      <button class="btn danger" @click="clearDone" :disabled="doneCount === 0">清理已完成</button>
      <button class="btn" @click="renameAll('[重要]')" :disabled="totalCount === 0">全部重命名</button>
    </section>

    <p v-if="totalCount === 0" class="empty">暂无待办</p>

    <ul v-else class="list">
      <TodoItem
        v-for="todo in filteredTodos"
        :key="todo.id"
        :id="todo.id"
        v-model:text="todo.text"
        v-model:done="todo.done"
        @remove="removeTodo"
      />
    </ul>
  </section>
</template>

<style scoped>
/* 你可以把 App.vue 里的样式拷贝过来，或先保持简洁 */
.header {
  margin-bottom: 12px;
}
.meta {
  color: #6e7781;
  font-size: 14px;
  margin: 6px 0 0;
}
.input-row {
  display: flex;
  gap: 8px;
  margin: 16px 0;
}
.input {
  flex: 1;
  height: 36px;
  padding: 0 12px;
  border: 1px solid #d0d7de;
  border-radius: 8px;
}
.toolbar {
  display: flex;
  gap: 8px;
  align-items: center;
  margin: 8px 0 16px;
  flex-wrap: wrap;
}
.spacer {
  flex: 1;
}
.btn {
  height: 32px;
  padding: 0 10px;
  border: 1px solid #d0d7de;
  border-radius: 8px;
  background: #fff;
  cursor: pointer;
}
.btn.active {
  border-color: #0969da;
  color: #0969da;
}
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.danger {
  border-color: #ffcccc;
  color: #b42318;
}
.list {
  list-style: none;
  padding: 0;
  margin: 12px 0 0;
  display: grid;
  gap: 8px;
}
.empty {
  color: #6e7781;
}
</style>