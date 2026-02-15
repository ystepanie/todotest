<script setup lang="ts">
import type { TodoFilter } from '~/types/todo'

const {
  filter,
  filteredTodos,
  remainingCount,
  completedCount,
  addTodo,
  toggleTodo,
  removeTodo,
  clearCompleted
} = useTodos()

const filters: Array<{ key: TodoFilter; label: string }> = [
  { key: 'all', label: '전체' },
  { key: 'active', label: '진행중' },
  { key: 'completed', label: '완료' }
]
</script>

<template>
  <main class="container">
    <section class="card">
      <h1>Todo List</h1>
      <TodoForm @add="addTodo" />

      <div class="toolbar">
        <div class="filters">
          <button
            v-for="item in filters"
            :key="item.key"
            class="filter-btn"
            :class="{ active: filter === item.key }"
            @click="filter = item.key"
          >
            {{ item.label }}
          </button>
        </div>

        <button v-if="completedCount > 0" class="clear-btn" @click="clearCompleted">
          완료 항목 삭제
        </button>
      </div>

      <TodoList :todos="filteredTodos" @toggle="toggleTodo" @remove="removeTodo" />

      <p class="summary">남은 할 일 {{ remainingCount }}개 / 완료 {{ completedCount }}개</p>
    </section>
  </main>
</template>

<style scoped>
.container {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 1.5rem 0.85rem;
}

.card {
  width: min(560px, 100%);
  min-height: 64vh;
  align-content: start;
  background: #ffffffcc;
  backdrop-filter: blur(2px);
  border: 1px solid #dbeafe;
  border-radius: 1rem;
  box-shadow: 0 8px 30px rgba(37, 99, 235, 0.09);
  padding: 1.25rem;
  display: grid;
  gap: 1rem;
}

h1 {
  margin: 0;
  font-size: 1.4rem;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.filters {
  display: flex;
  gap: 0.5rem;
}

.filter-btn,
.clear-btn {
  border: 1px solid #bfdbfe;
  background: #eff6ff;
  color: #1d4ed8;
  border-radius: 999px;
  padding: 0.35rem 0.8rem;
  cursor: pointer;
}

.filter-btn.active {
  background: #2563eb;
  color: #fff;
  border-color: #2563eb;
}

.clear-btn {
  color: #9f1239;
  border-color: #fbcfe8;
  background: #fdf2f8;
}

.summary {
  margin: 0;
  color: #475569;
  font-size: 0.92rem;
}

@media (max-width: 640px) {
  .container {
    padding: 1rem 0.5rem;
  }

  .card {
    width: 88%;
    min-height: 68vh;
    padding: 1rem;
  }
}
</style>
