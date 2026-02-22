import { createRouter, createWebHistory } from "vue-router";
import TodoPage from "../pages/TodoPage.vue";
import StatsPage from "../pages/StatsPage.vue";

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", name: "todo", component: TodoPage },
    { path: "/stats", name: "stats", component: StatsPage },
  ],
});