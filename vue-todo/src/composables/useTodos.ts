import { computed, ref, watch } from "vue";
import type { Todo } from "../types/todo";

export type Filter = "all" | "active" | "done";

type UseTodosOptions = {
  storageKey?: string;
};

export function useTodos(options: UseTodosOptions = {}) {
  const storageKey = options.storageKey ?? "vue-todo-v1";

  const inputText = ref("");
  const filter = ref<Filter>("all");
  const todos = ref<Todo[]>([]);

  // 启动加载
  const raw = localStorage.getItem(storageKey);
  if (raw) {
    try {
      todos.value = JSON.parse(raw) as Todo[];
    } catch (e) {
      console.error("Failed to parse todos from localStorage", e);
      localStorage.removeItem(storageKey);
      todos.value = [];
    }
  }

  // 自动保存
  watch(
    todos,
    (newTodos) => {
      localStorage.setItem(storageKey, JSON.stringify(newTodos));
    },
    { deep: true }
  );

  // 统计
  const totalCount = computed(() => todos.value.length);
  const doneCount = computed(() => todos.value.filter((t) => t.done).length);
  const undoneCount = computed(() => totalCount.value - doneCount.value);

  // 筛选
  const filteredTodos = computed(() => {
    if (filter.value === "all") return todos.value;
    if (filter.value === "active") return todos.value.filter((t) => !t.done);
    return todos.value.filter((t) => t.done);
  });

  // actions
  function addTodo() {
    const text = inputText.value.trim();
    if (!text) return;

    todos.value.unshift({
      id: Date.now(),
      text,
      done: false,
    });

    inputText.value = "";
  }

  function removeTodo(id: number) {
    todos.value = todos.value.filter((t) => t.id !== id);
  }

  function renameAll(prefix:string){
    const p=prefix.trim();
    if(!p) return;

    todos.value=todos.value.map((t)=>({...t,text:`${p}${t.text}`}));
  }

  function markAll(done: boolean) {
    todos.value = todos.value.map((t) => ({ ...t, done }));
  }

  function clearDone() {
    if (!confirm("Are you sure to clear all finished todos?")) return;
    todos.value = todos.value.filter((t) => !t.done);
  }

  return {
    // state
    inputText,
    filter,
    todos,

    // derived
    filteredTodos,
    totalCount,
    doneCount,
    undoneCount,

    // actions
    addTodo,
    removeTodo,
    renameAll,
    markAll,
    clearDone,
  };
}