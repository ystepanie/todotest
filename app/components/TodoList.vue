<script setup lang="ts">
import type { Todo } from '~/types/todo'

defineProps<{
  todos: Todo[]
}>()

const emit = defineEmits<{
  toggle: [id: string]
  remove: [id: string]
}>()
</script>

<template>
  <ul v-if="todos.length" class="todo-list">
    <TodoItem
      v-for="todo in todos"
      :key="todo.id"
      :todo="todo"
      @toggle="emit('toggle', $event)"
      @remove="emit('remove', $event)"
    />
  </ul>
  <p v-else class="empty">할 일이 없습니다.</p>
</template>

<style scoped>
.todo-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.7rem;
}

.empty {
  border: 1px dashed #cbd5e1;
  border-radius: 0.65rem;
  margin: 0;
  padding: 1rem;
  text-align: center;
  color: #64748b;
  background: #f8fafc;
}
</style>
